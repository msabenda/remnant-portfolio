'use client';

import { ArrowUp } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Site-wide motion layer: scroll progress bar, glow-card spotlight and tilt,
 * a dot-and-ring cursor on fine pointers, scroll reveals, number count-ups,
 * and a back-to-top button. Every effect stands down for reduced motion.
 */
export function Effects() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  // Scroll progress + back-to-top visibility
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        if (progress.current) progress.current.style.transform = `scaleX(${ratio})`;
        setShowTop(window.scrollY > 700);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  // Spotlight + tilt on cards
  useEffect(() => {
    const still = reduceMotion();
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>('.card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (!still && card.classList.contains('tilt')) {
        card.style.setProperty('--ry', `${((x / rect.width) - 0.5) * 6}deg`);
        card.style.setProperty('--rx', `${((y / rect.height) - 0.5) * -6}deg`);
      }
    };
    const onLeave = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>('.tilt');
      if (card && !card.contains(event.relatedTarget as Node | null)) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onLeave, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onLeave);
    };
  }, []);

  // Dot-and-ring cursor (fine pointers only)
  useEffect(() => {
    if (reduceMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const root = document.documentElement;
    let x = -100, y = -100, rx = -100, ry = -100, frame = 0;
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      root.classList.add('has-cursor');
      const hot = (event.target as Element | null)?.closest?.('a, button, input, select, textarea, label, [role="button"], .gallery-item');
      ring.current?.classList.toggle('hot', Boolean(hot));
    };
    const onOut = (event: PointerEvent) => { if (!event.relatedTarget) root.classList.remove('has-cursor'); };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      root.classList.remove('has-cursor');
    };
  }, []);

  // Scroll reveals and count-ups, re-armed on every route change
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('.reveal:not(.in)')];
    const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')];
    items.forEach(item => {
      const siblings = item.parentElement ? [...item.parentElement.children].filter(child => child.classList.contains('reveal')) : [item];
      item.style.setProperty('--d', `${(siblings.indexOf(item) % 4) * 90}ms`);
    });

    // Section eyebrows "decrypt" from random glyphs into their text when revealed.
    const glyphs = 'ABCDEF0123456789#$%&/<>[]{}=+*';
    const scramble = (element: HTMLElement) => {
      const label = element.querySelector<HTMLElement>('.eyebrow');
      if (!label || reduceMotion()) return;
      const text = label.dataset.text ?? label.textContent ?? '';
      label.dataset.text = text;
      label.setAttribute('aria-label', text);
      label.classList.add('scrambling');
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 900);
        const settled = Math.floor(t * text.length);
        label.textContent = [...text].map((char, i) => i < settled || char === ' ' ? char : glyphs[(Math.random() * glyphs.length) | 0]).join('');
        if (t < 1) requestAnimationFrame(tick);
        else { label.textContent = text; label.classList.remove('scrambling'); }
      };
      requestAnimationFrame(tick);
    };

    const runCount = (element: HTMLElement) => {
      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix ?? '';
      if (!Number.isFinite(target) || reduceMotion()) { element.textContent = `${target}${suffix}`; return; }
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        element.textContent = `${Math.round(target * (1 - Math.pow(1 - t, 3)))}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (reduceMotion() || !('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('in'));
      counters.forEach(runCount);
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        if (element.dataset.count !== undefined) runCount(element);
        else {
          element.classList.add('in');
          if (element.classList.contains('sec-head')) scramble(element);
        }
        observer.unobserve(element);
      });
    }, { rootMargin: '0px 0px -8%', threshold: 0.08 });

    items.forEach(item => observer.observe(item));
    counters.forEach(counter => observer.observe(counter));
    return () => observer.disconnect();
  }, [pathname]);

  return <>
    <div id="scroll-progress" ref={progress} aria-hidden="true"/>
    <div id="cursor-dot" ref={dot} aria-hidden="true"/>
    <div id="cursor-ring" ref={ring} aria-hidden="true"/>
    <button
      className={showTop ? 'to-top show' : 'to-top'}
      aria-label="Back to top"
      tabIndex={showTop ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' })}
    ><ArrowUp size={18}/></button>
  </>;
}
