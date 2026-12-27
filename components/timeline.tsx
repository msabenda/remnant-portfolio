import { ArrowUpRight } from 'lucide-react';

export type TimelineEntry = {
  title: string;
  organization: string;
  date?: string;
  description: string;
  href?: string;
  demo?: boolean;
};

const initials = (name: string) => name.replace(/[^A-Za-z ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join('').toUpperCase();

/** Vertical timeline of glow cards with glowing nodes on the rail. */
export function Timeline({ items, compact = false }: { items: readonly TimelineEntry[]; compact?: boolean }) {
  return <ol className={compact ? 'timeline compact' : 'timeline'}>
    {items.map((item, index) => <li key={`${item.title}-${index}`} className="tl-item reveal">
      <article className="tl-card card">
        {!compact && <span className="tl-logo" aria-hidden="true">{initials(item.organization)}</span>}
        <div className="tl-body">
          <div className="tl-head">
            <div><p className="tl-org">{item.organization}</p><h3 className="tl-title">{item.title}</h3></div>
            {item.date && <span className="tl-date">{item.date}</span>}
          </div>
          <p className="tl-text">{item.description}</p>
          {item.demo && <span className="demo-label">Demo · replace with real information</span>}
          {item.href && <a className="text-link" href={item.href} target="_blank" rel="noreferrer">View evidence <ArrowUpRight size={14}/></a>}
        </div>
      </article>
    </li>)}
  </ol>;
}
