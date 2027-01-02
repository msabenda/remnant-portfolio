import { ArrowUpRight } from 'lucide-react';
import { certificates } from '@/lib/profile-data';

const initials = (issuer: string) => issuer.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join('').toUpperCase();

/** Certification cards. "Verify" appears once a credential URL is added in lib/profile-data.ts. */
export function Certifications({ limit }: { limit?: number }) {
  const items = certificates.filter(item => !/add/i.test(item.date)).slice(0, limit);
  return <div className="cert-grid">
    {items.map(item => <article key={item.title} className="cert card reveal">
      {item.logo
        // eslint-disable-next-line @next/next/no-img-element -- tiny static badge; next/image adds nothing here
        ? <span className="cert-logo has-img"><img src={item.logo} alt={`${item.organization} logo`} width={52} height={52} loading="lazy"/></span>
        : <span className="cert-logo" aria-hidden="true">{initials(item.organization)}</span>}
      <div className="cert-body">
        <h3>{item.title}</h3>
        <p>{item.organization}</p>
        <div className="cert-foot">
          {item.date && <time>{item.date}</time>}
          {item.href
            ? <a href={item.href} target="_blank" rel="noreferrer">Verify <ArrowUpRight size={13}/><span className="sr-only"> {item.title}</span></a>
            : item.credentialId && <code title="Credential ID">ID {item.credentialId}</code>}
        </div>
      </div>
    </article>)}
  </div>;
}
