'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { articles, credentials, featuredProjects, profile, roles, securityStack, tools } from '@/lib/content';
import { awards, certificates } from '@/lib/profile-data';
import { useTheme } from './theme-provider';

type Line = { id: number; kind: 'cmd' | 'ok' | 'dim' | 'hl' | 'warn' | 'err' | 'out'; body: ReactNode };

const pages: Record<string, string> = {
  home: '/', about: '/about', projects: '/projects', achievements: '/achievements',
  gallery: '/achievements/gallery', writing: '/writing', blog: '/writing', contact: '/contact',
};

const help: [string, string][] = [
  ['whoami', 'who is behind this terminal'],
  ['about', 'current roles'],
  ['skills', 'security stack and tools'],
  ['projects', 'open-source work'],
  ['writing', 'latest field notes'],
  ['achievements', 'awards and recognition'],
  ['certs', 'certifications'],
  ['contact', 'ways to reach me'],
  ['neofetch', 'system summary'],
  ['ls', 'list pages'],
  ['cd <page>', 'open a page, e.g. cd projects'],
  ['theme', 'toggle light / dark'],
  ['history', 'previous commands'],
  ['clear', 'clear the screen'],
];

const ascii = String.raw`  __  __ _   _
 |  \/  | \ | |   msambili@portfolio
 | |\/| |  \| |   ------------------
 | |  | | |\  |
 |_|  |_|_| \_|`;

const quick = ['help', 'whoami', 'skills', 'projects', 'neofetch', 'contact'];

let nextId = 0;
const line = (kind: Line['kind'], body: ReactNode): Line => ({ id: nextId++, kind, body });
const kv = (key: string, value: ReactNode) => <><span className="k">{key}</span>{value}</>;

export function Terminal() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [lines, setLines] = useState<Line[]>(() => [
    line('ok', 'Secure shell established. Session is sandboxed and read-only.'),
    line('dim', <>Type <b>help</b> to list commands, or tap a shortcut below.</>),
  ]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const respond = (raw: string): Line[] | 'clear' => {
    const [command = '', ...args] = raw.trim().split(/\s+/);
    const arg = args.join(' ');
    switch (command.toLowerCase()) {
      case '': return [];
      case 'help':
        return [line('hl', 'Available commands:'), ...help.map(([name, text]) => line('out', kv(name, <span className="dim-text">{text}</span>)))];
      case 'whoami':
        return [line('ok', profile.name), line('out', profile.summary), line('dim', profile.headline)];
      case 'about':
        return roles.map(role => line('out', kv(role.organization, role.role)));
      case 'skills':
        return [line('hl', '# security stack'), line('out', securityStack.join(' · ')), line('hl', '# tools'), line('out', tools.join(' · '))];
      case 'projects':
        return featuredProjects.map(project => line('out', kv(project.label, <a href={project.href} target="_blank" rel="noreferrer">{project.title}</a>)));
      case 'writing':
      case 'blog':
        return articles.slice().reverse().slice(0, 5).map(article => line('out', kv(article.date, <Link href={`/writing/${article.slug}`}>{article.title}</Link>)));
      case 'achievements':
        return awards.map(award => line('out', kv(award.date, award.title)));
      case 'certs':
        return certificates.map(cert => line('out', kv(cert.organization, cert.title)));
      case 'contact':
      case 'socials':
        return profile.socials.map(social => line('out', kv(social.label, <a href={social.href} target={social.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">{social.handle}</a>)));
      case 'neofetch':
        return [
          line('out', <pre className="term-ascii">{ascii}</pre>),
          line('out', kv('role', 'Developer Advocate · Cybersecurity Professional · API Security Specialist')),
          line('out', kv('research', 'Agentic AI security')),
          line('out', kv('community', 'Community Lead, APICon Tanzania')),
          line('out', kv('location', profile.location)),
          line('out', kv('certs', credentials.join(', '))),
          line('out', kv('projects', `${featuredProjects.length} open-source`)),
          line('out', kv('uptime', 'learning since day one')),
        ];
      case 'ls':
        return [line('out', Object.keys(pages).filter(page => page !== 'blog').map(page => `${page}/`).join('   '))];
      case 'cd':
      case 'open': {
        const target = pages[arg.toLowerCase().replace(/[/~.]/g, '') || 'home'];
        if (!target) return [line('err', `cd: no such page: ${arg}. Try ls.`)];
        router.push(target);
        return [line('ok', `opening ${target} …`)];
      }
      case 'theme':
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
        return [line('ok', `theme set to ${resolvedTheme === 'dark' ? 'light' : 'dark'}`)];
      case 'history':
        return history.length ? history.map((entry, index) => line('dim', `${String(index + 1).padStart(3)}  ${entry}`)) : [line('dim', 'no history yet')];
      case 'date':
        return [line('out', new Date().toString())];
      case 'echo':
        return [line('out', arg)];
      case 'clear':
        return 'clear';
      case 'sudo':
        return [line('warn', 'Permission denied: least privilege applies here too.')];
      case 'rm':
        return [line('err', 'Blocked by policy. Nice try.')];
      case 'exit':
        return [line('dim', 'There is no escape. Try contact instead.')];
      default:
        return [line('err', `command not found: ${command}. Type help.`)];
    }
  };

  const run = (raw: string) => {
    const output = respond(raw);
    if (raw.trim()) setHistory(previous => [...previous, raw.trim()]);
    setCursor(-1);
    setValue('');
    if (output === 'clear') { setLines([]); return; }
    setLines(previous => [...previous, line('cmd', <><span className="term-prompt">visitor@msambili:~$</span>{raw}</>), ...output]);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') { event.preventDefault(); run(value); }
    else if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault();
      const next = cursor < 0 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (event.key === 'ArrowDown' && cursor >= 0) {
      event.preventDefault();
      const next = cursor + 1;
      setCursor(next >= history.length ? -1 : next);
      setValue(next >= history.length ? '' : history[next]);
    } else if (event.key === 'Tab') {
      const names = help.map(([name]) => name.split(' ')[0]);
      const match = names.find(name => value && name.startsWith(value.toLowerCase()));
      if (match) { event.preventDefault(); setValue(match); }
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      setLines([]);
    }
  };

  return <div className="reveal">
    <div className="term">
      <div className="term-bar"><i/><i/><i/><span>visitor@msambili: ~ (zsh)</span></div>
      <div className="term-body" ref={body} role="log" aria-live="polite" aria-label="Terminal output" onClick={() => input.current?.focus({ preventScroll: true })}>
        {lines.map(item => <div key={item.id} className={`ln ${item.kind}`}>{item.body}</div>)}
      </div>
      <label className="term-input">
        <span className="term-prompt"><b>visitor@msambili</b>:~$</span>
        <input
          ref={input}
          value={value}
          onChange={event => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="type a command…"
        />
      </label>
    </div>
    <div className="term-quick">{quick.map(command => <button key={command} type="button" onClick={() => run(command)}>{command}</button>)}</div>
  </div>;
}
