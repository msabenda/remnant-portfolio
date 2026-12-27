import type { ReactNode } from 'react';

/** Inner-page frame: grid-lit hero with a ghost word, then the page content. */
export function PageShell({ index, title, accent, intro, ghost, children }: {
  index: string;
  title: string;
  accent?: string;
  intro: string;
  ghost?: string;
  children: ReactNode;
}) {
  return <>
    <header className="page-hero" data-ghost={ghost}>
      <div className="shell">
        <p className="eyebrow reveal">{index}</p>
        <h1 className="reveal">{title}{accent && <> <em>{accent}</em></>}</h1>
        <p className="page-intro reveal">{intro}</p>
      </div>
    </header>
    <div className="shell page-content">{children}</div>
  </>;
}
