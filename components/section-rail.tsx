'use client';

import { useEffect, useState } from 'react';

/** Fixed scroll-spy on the right edge: one tick per section, labelled on hover, the current one lit. */
export function SectionRail({ sections }: { sections: readonly { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(sections[0]?.id);

  useEffect(() => {
    const elements = sections.map(section => document.getElementById(section.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setCurrent(visible.target.id);
    }, { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.01] });
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const index = Math.max(0, sections.findIndex(section => section.id === current));

  return <nav className="section-rail" aria-label="Sections on this page">
    <span className="rail-count" aria-hidden="true">{String(index + 1).padStart(2, '0')}<i>/{String(sections.length).padStart(2, '0')}</i></span>
    <ol>
      {sections.map(section => <li key={section.id}>
        <a href={`#${section.id}`} aria-current={section.id === current ? 'true' : undefined}><span>{section.label}</span></a>
      </li>)}
    </ol>
  </nav>;
}
