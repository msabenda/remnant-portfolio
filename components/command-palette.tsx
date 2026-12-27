'use client';

import { useRouter } from 'next/navigation';
import { ArrowRight, Copy, CornerDownLeft, Download, FileText, FolderGit2, Moon, PenLine, Search, Sun } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { articles, featuredProjects, profile } from '@/lib/content';
import { useTheme } from './theme-provider';
import { GitHubIcon, LinkedInIcon } from './brand-icons';

type Item = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ComponentType<{ size?: number }>;
  run: () => void;
};

/**
 * ⌘K / Ctrl+K palette: jump to any page, project, or article, or run an action.
 * `open` and `onClose` are controlled by the sidebar so its search button and the shortcut share state.
 */
export function CommandPalette({ open, onClose, pages, cv, onCopied }: {
  open: boolean;
  onClose: () => void;
  pages: readonly { label: string; href: string; icon: ComponentType<{ size?: number }> }[];
  cv: string | null;
  onCopied: () => void;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    const external = (href: string) => () => window.open(href, '_blank', 'noopener,noreferrer');
    const github = profile.socials.find(social => social.label === 'GitHub')?.href;
    const linkedin = profile.socials.find(social => social.label === 'LinkedIn')?.href;
    return [
      ...pages.map(page => ({ id: `page-${page.href}`, group: 'Pages', label: page.label, hint: page.href, icon: page.icon, run: go(page.href) })),
      ...featuredProjects.map(project => ({ id: `project-${project.slug}`, group: 'Projects', label: project.title, hint: project.label, icon: FolderGit2, run: go(`/projects/${project.slug}`) })),
      ...articles.slice().reverse().map(article => ({ id: `article-${article.slug}`, group: 'Writing', label: article.title, hint: article.category, icon: PenLine, run: go(`/writing/${article.slug}`) })),
      { id: 'theme', group: 'Actions', label: resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme', icon: resolvedTheme === 'dark' ? Sun : Moon, run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark') },
      { id: 'email', group: 'Actions', label: 'Copy email address', hint: profile.email, icon: Copy, run: () => { void navigator.clipboard?.writeText(profile.email).then(onCopied); } },
      cv
        ? { id: 'cv', group: 'Actions', label: 'Download CV', hint: 'PDF', icon: Download, run: () => { window.location.href = cv; } }
        : { id: 'cv', group: 'Actions', label: 'Request my CV', hint: 'by email', icon: FileText, run: () => { window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('CV request')}`; } },
      ...(github ? [{ id: 'github', group: 'Actions', label: 'Open GitHub', hint: 'github.com/msabenda', icon: GitHubIcon, run: external(github) }] : []),
      ...(linkedin ? [{ id: 'linkedin', group: 'Actions', label: 'Open LinkedIn', icon: LinkedInIcon, run: external(linkedin) }] : []),
    ];
  }, [pages, cv, resolvedTheme, router, setTheme, onCopied]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return items;
    return items.filter(item => {
      const haystack = `${item.group} ${item.label} ${item.hint ?? ''}`.toLowerCase();
      return terms.every(term => haystack.includes(term));
    });
  }, [items, query]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      input.current?.focus();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);

  const run = (item: Item | undefined) => {
    if (!item) return;
    onClose();
    setQuery('');
    setCursor(0);
    item.run();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); setCursor(c => Math.min(results.length - 1, c + 1)); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setCursor(c => Math.max(0, c - 1)); }
    else if (event.key === 'Enter') { event.preventDefault(); run(results[cursor]); }
  };

  // Keep the highlighted row in view while arrowing through results.
  useEffect(() => {
    dialog.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [cursor]);

  let lastGroup = '';
  return <dialog ref={dialog} className="palette" aria-label="Command palette" onClose={onClose} onClick={event => { if (event.target === dialog.current) onClose(); }}>
    <div className="palette-box" onKeyDown={onKeyDown}>
      <label className="palette-search">
        <Search size={17}/>
        <input
          ref={input}
          value={query}
          onChange={event => { setQuery(event.target.value); setCursor(0); }}
          placeholder="Search pages, projects, articles, actions…"
          aria-label="Search"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-activedescendant={results[cursor] ? `pal-${results[cursor].id}` : undefined}
        />
        <kbd>esc</kbd>
      </label>
      <ul id="palette-results" className="palette-results" role="listbox">
        {results.length === 0 && <li className="palette-empty">No results for “{query}”</li>}
        {results.map((item, index) => {
          const Icon = item.icon;
          const heading = item.group !== lastGroup ? item.group : null;
          lastGroup = item.group;
          return <li key={item.id} role="presentation">
            {heading && <p className="palette-group" aria-hidden="true">{heading}</p>}
            <div
              id={`pal-${item.id}`}
              role="option"
              aria-selected={index === cursor}
              className="palette-item"
              onPointerMove={() => setCursor(index)}
              onClick={() => run(item)}
            >
              <span className="palette-icon"><Icon size={15}/></span>
              <span className="palette-label">{item.label}</span>
              {item.hint && <small>{item.hint}</small>}
              {index === cursor ? <CornerDownLeft size={14} className="palette-enter"/> : <ArrowRight size={14} className="palette-enter dim"/>}
            </div>
          </li>;
        })}
      </ul>
      <p className="palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span><kbd>1</kbd>–<kbd>7</kbd> jump to a page</span></p>
    </div>
  </dialog>;
}
