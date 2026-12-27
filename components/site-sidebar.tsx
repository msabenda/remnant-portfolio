'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Check, Copy, Download, FileText, FolderGit2, House, Images, Mail, MapPin, Menu, PenLine, Search, Send, Trophy, UserRound, X } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile } from '@/lib/content';
import { assetPath } from '@/lib/paths';
import { GitHubIcon, LinkedInIcon, XIcon } from './brand-icons';
import { CommandPalette } from './command-palette';
import { ThemeToggle } from './theme-toggle';

const links = [
  { label: 'Home', href: '/', icon: House },
  { label: 'About', href: '/about', icon: UserRound },
  { label: 'Projects', href: '/projects', icon: FolderGit2 },
  { label: 'Achievements', href: '/achievements', icon: Trophy },
  { label: 'Gallery', href: '/achievements/gallery', icon: Images },
  { label: 'Writing', href: '/writing', icon: PenLine },
  { label: 'Contact', href: '/contact', icon: Mail },
] as const;

const socialIcons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, X: XIcon } as const;
const RING = 2 * Math.PI * 64; // circumference of the progress ring (r = 64)

function activeHref(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  // The longest matching link wins, so /achievements/gallery highlights Gallery only.
  return links
    .filter(link => link.href === '/' ? path === '/' : path === link.href || path.startsWith(`${link.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

const typing = (target: EventTarget | null) => target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

// useLayoutEffect warns during server rendering; fall back to useEffect there.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** `cv` is the CV link when public/cv.pdf exists, otherwise null (the button becomes a request by email). */
export function SiteSidebar({ cv }: { cv: string | null }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mac, setMac] = useState(false);
  const current = activeHref(usePathname());
  const close = () => setOpen(false);
  const nav = useRef<HTMLElement>(null);
  const avatar = useRef<HTMLDivElement>(null);
  const [marker, setMarker] = useState<{ y: number; h: number } | null>(null);

  // Slide the glowing marker to the active link; re-measure on resize.
  useIsoLayoutEffect(() => {
    const measure = () => {
      const link = nav.current?.querySelector<HTMLElement>('a[aria-current="page"]');
      setMarker(link ? { y: link.offsetTop, h: link.offsetHeight } : null);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [current]);

  // Show ⌘ instead of Ctrl on Apple devices.
  useEffect(() => {
    const id = window.setTimeout(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), 0);
    return () => window.clearTimeout(id);
  }, []);

  // Page scroll progress drives the ring around the avatar.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [current]);

  // Keyboard: ⌘K / Ctrl+K or "/" opens search, 1–7 jump to pages, Esc closes the drawer.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setPalette(p => !p); return; }
      if (event.key === 'Escape') { setOpen(false); return; }
      if (event.metaKey || event.ctrlKey || event.altKey || typing(event.target) || document.querySelector('dialog[open]')) return;
      if (event.key === '/') { event.preventDefault(); setPalette(true); return; }
      const index = Number(event.key) - 1;
      if (Number.isInteger(index) && links[index]) { setOpen(false); router.push(links[index].href); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [router]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const onCopied = useCallback(() => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, []);

  const copyEmail = () => { void navigator.clipboard?.writeText(profile.email).then(onCopied); };

  // Avatar leans toward the pointer.
  const tilt = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = avatar.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--ax', `${((event.clientY - rect.top) / rect.height - 0.5) * -18}deg`);
    el.style.setProperty('--ay', `${((event.clientX - rect.left) / rect.width - 0.5) * 18}deg`);
  };
  const untilt = () => { avatar.current?.style.setProperty('--ax', '0deg'); avatar.current?.style.setProperty('--ay', '0deg'); };

  // Glow that follows the pointer across the nav.
  const glow = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--ny', `${event.clientY - rect.top}px`);
    event.currentTarget.style.setProperty('--nx', `${event.clientX - rect.left}px`);
  };

  return <>
    <header className="topbar">
      <Link className="wordmark" href="/" onClick={close}>
        <Image src={assetPath('/profile/msambili-ndaga.jpg')} alt="" width={32} height={32}/>
        Msambili <span>Ndaga</span>
      </Link>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Search the site" onClick={() => setPalette(true)}><Search size={17}/></button>
        <ThemeToggle/>
        <button className="icon-button menu-toggle" aria-expanded={open} aria-controls="site-sidebar" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X size={19}/> : <Menu size={19}/>}
        </button>
      </div>
    </header>

    <div className={open ? 'sb-scrim open' : 'sb-scrim'} onClick={close} aria-hidden="true"/>

    <aside id="site-sidebar" className={open ? 'sidebar open' : 'sidebar'} aria-label="Site">
      <div className="sb-user">
        <div className="avatar interactive" ref={avatar} onPointerMove={tilt} onPointerLeave={untilt}>
          <svg className="avatar-progress" viewBox="0 0 140 140" aria-hidden="true">
            <circle cx="70" cy="70" r="64"/>
            <circle cx="70" cy="70" r="64" className="bar" style={{ strokeDasharray: RING, strokeDashoffset: RING * (1 - progress) }}/>
          </svg>
          <div className="avatar-photo"><Image src={assetPath('/profile/msambili-ndaga.jpg')} alt="Portrait of Msambili Ndaga" fill sizes="116px" priority/></div>
          <span className="avatar-pct" aria-hidden="true">{Math.round(progress * 100)}%</span>
          <span className="avatar-status" title="Open to collaborations" aria-hidden="true"/>
        </div>
        <p className="sb-name">Msambili Ndaga</p>
        <p className="sb-role">Developer Advocate · Cybersecurity Professional</p>
        <p className="sb-loc"><MapPin size={13}/>{profile.location}</p>
      </div>

      <button className="sb-search" onClick={() => setPalette(true)}>
        <Search size={15}/><span>Search…</span>
        <kbd>{mac ? '⌘' : 'Ctrl'} K</kbd>
      </button>

      <nav className="sb-nav" aria-label="Primary" ref={nav} onPointerMove={glow}>
        <span className="sb-glow" aria-hidden="true"/>
        <span className={marker ? 'sb-marker on' : 'sb-marker'} aria-hidden="true" style={marker ? { transform: `translateY(${marker.y}px)`, height: marker.h } : undefined}/>
        {links.map(({ label, href, icon: Icon }, index) => <Link key={href} href={href} onClick={close} aria-current={current === href ? 'page' : undefined} aria-keyshortcuts={String(index + 1)} style={{ '--i': index } as React.CSSProperties}>
          <span aria-hidden="true"><Icon size={16}/></span>
          <span>{label}</span>
          <kbd className="sb-key" aria-hidden="true">{index + 1}</kbd>
        </Link>)}
      </nav>

      <div className="sb-foot">
        <div className="sb-socials">
          {profile.socials.filter(social => !social.href.startsWith('mailto:')).map(social => {
            const Icon = socialIcons[social.label as keyof typeof socialIcons];
            return Icon && <a key={social.href} href={social.href} aria-label={social.label} data-tip={social.label} target="_blank" rel="noreferrer"><Icon size={15}/></a>;
          })}
          <button type="button" onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email address'} data-tip={copied ? 'Copied!' : 'Copy email'} className={copied ? 'copied' : undefined}>
            {copied ? <Check size={15}/> : <Copy size={15}/>}
          </button>
          <a href={`mailto:${profile.email}`} aria-label="Email" data-tip="Email"><Mail size={15}/></a>
        </div>
        <div className="sb-actions">
          <Link className="sb-cta" href="/contact" onClick={close}><Send size={15}/> Let&apos;s talk</Link>
          <ThemeToggle/>
        </div>
        {cv
          ? <a className="sb-cv" href={cv} download="Msambili-Ndaga-CV.pdf"><Download size={15}/> Download CV</a>
          : <a className="sb-cv" href={`mailto:${profile.email}?subject=${encodeURIComponent('CV request')}`}><FileText size={15}/> Request my CV</a>}
      </div>
    </aside>

    <div className={copied ? 'toast show' : 'toast'} role="status">{copied && <><Check size={15}/> Email copied to clipboard</>}</div>

    <CommandPalette open={palette} onClose={() => setPalette(false)} pages={links} cv={cv} onCopied={onCopied}/>
  </>;
}
