'use client';

import { useEffect, useRef } from 'react';

type Node = { x: number; y: number; vx: number; vy: number; r: number };

/** Drifting node network behind the hero. Nodes link when close and reach toward the pointer. */
export function NetworkCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0, height = 0, frame = 0, visible = true, tick = 0;
    let nodes: Node[] = [];
    let ac1 = '59, 156, 255', ac2 = '34, 211, 238';
    const pointer = { x: -9999, y: -9999 };

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      ac1 = styles.getPropertyValue('--ac1').trim() || ac1;
      ac2 = styles.getPropertyValue('--ac2').trim() || ac2;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = element.clientWidth;
      height = element.clientHeight;
      element.width = width * dpr;
      element.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(28, Math.min(90, Math.round((width * height) / 15000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
      }));
    };

    const draw = () => {
      if (tick++ % 60 === 0) readColors();
      context.clearRect(0, 0, width, height);
      const link = Math.min(150, width / 7);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!still) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
          const dx = pointer.x - a.x, dy = pointer.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 200 && dist > 1) { a.x += (dx / dist) * 0.25; a.y += (dy / dist) * 0.25; }
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            context.strokeStyle = `rgba(${ac1}, ${(1 - d / link) * 0.32})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
        const pd = Math.hypot(pointer.x - a.x, pointer.y - a.y);
        if (pd < 200) {
          context.strokeStyle = `rgba(${ac2}, ${(1 - pd / 200) * 0.55})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
        context.fillStyle = `rgba(${pd < 200 ? ac2 : ac1}, 0.9)`;
        context.beginPath();
        context.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        context.fill();
      }
    };

    const loop = () => {
      draw();
      if (visible && !still) frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (still) draw();
    };
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };

    readColors();
    resize();
    loop();

    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !wasVisible && !still) { cancelAnimationFrame(frame); loop(); }
    });
    observer.observe(element);
    const onResize = () => { resize(); if (still) draw(); };
    window.addEventListener('resize', onResize);
    element.parentElement?.addEventListener('pointermove', onMove, { passive: true });
    element.parentElement?.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      element.parentElement?.removeEventListener('pointermove', onMove);
      element.parentElement?.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvas} className="hero-canvas" aria-hidden="true"/>;
}
