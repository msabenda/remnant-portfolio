import type { ReactNode } from 'react';

/** Section title with a pill eyebrow, an outlined "ghost" word behind it, and an optional action. */
export function SectionHead({ eyebrow, title, lead, ghost, action, center = false }: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  ghost?: string;
  action?: ReactNode;
  center?: boolean;
}) {
  return <header className={`sec-head reveal${center ? ' center' : ''}`} data-ghost={ghost}>
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
    {action}
  </header>;
}
