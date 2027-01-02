'use client';

import { useEffect } from 'react';

const verdicts = [
  { min: 0, text: 'Early days. Start with identity: one agent, one role, no long-lived keys.' },
  { min: 0.4, text: 'A foundation is there. The unticked items are your roadmap.' },
  { min: 0.7, text: 'Strong posture. Close the last gaps before your agents get more autonomy.' },
  { min: 1, text: 'Excellent. Now test that kill switch again, on purpose, this month.' },
];

/**
 * Turns markdown task lists (`- [ ] item`) in an article into a working self-audit:
 * boxes become clickable, a live score appears under the list, and answers stay in this browser only.
 */
export function ArticleInteractions({ slug }: { slug: string }) {
  useEffect(() => {
    const lists = [...document.querySelectorAll<HTMLUListElement>('.reading-prose ul.contains-task-list')];
    const cleanups: Array<() => void> = [];

    lists.forEach((list, listIndex) => {
      const boxes = [...list.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
      if (!boxes.length) return;
      const key = `audit:${slug}:${listIndex}`;
      let saved: boolean[] = [];
      try { saved = JSON.parse(localStorage.getItem(key) ?? '[]'); } catch { /* ignore */ }

      list.classList.add('audit-list');
      const meter = document.createElement('div');
      meter.className = 'audit-score';
      meter.setAttribute('role', 'status');
      meter.setAttribute('aria-live', 'polite');
      list.after(meter);

      const update = () => {
        const done = boxes.filter(box => box.checked).length;
        const ratio = done / boxes.length;
        const verdict = [...verdicts].reverse().find(item => ratio >= item.min) ?? verdicts[0];
        meter.innerHTML = '';
        const head = document.createElement('div');
        head.className = 'audit-head';
        head.innerHTML = `<strong>${done}<span>/${boxes.length}</span></strong><em>Your agentic cloud score</em>`;
        const bar = document.createElement('div');
        bar.className = 'audit-bar';
        bar.style.setProperty('--p', String(ratio));
        const text = document.createElement('p');
        text.textContent = verdict.text;
        meter.append(head, bar, text);
        boxes.forEach(box => box.closest('li')?.classList.toggle('is-done', box.checked));
        try { localStorage.setItem(key, JSON.stringify(boxes.map(box => box.checked))); } catch { /* ignore */ }
      };

      boxes.forEach((box, index) => {
        box.disabled = false;
        box.checked = Boolean(saved[index]);
        const label = box.closest('li')?.textContent?.trim() ?? `Item ${index + 1}`;
        box.setAttribute('aria-label', label);
        box.addEventListener('change', update);
      });
      // Clicking anywhere on the row toggles its box, like a label would.
      const onRowClick = (event: MouseEvent) => {
        const row = (event.target as HTMLElement).closest('li');
        if (!row || (event.target as HTMLElement).closest('input, a')) return;
        const box = row.querySelector<HTMLInputElement>('input[type="checkbox"]');
        if (box) { box.checked = !box.checked; update(); }
      };
      list.addEventListener('click', onRowClick);
      update();

      cleanups.push(() => {
        boxes.forEach(box => box.removeEventListener('change', update));
        list.removeEventListener('click', onRowClick);
        meter.remove();
      });
    });

    return () => cleanups.forEach(fn => fn());
  }, [slug]);

  return null;
}
