import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '@/lib/content';

const navigation = [
  ['About', '/about'],
  ['Projects', '/projects'],
  ['Achievements', '/achievements'],
  ['Gallery', '/achievements/gallery'],
  ['Writing', '/writing'],
  ['Contact', '/contact'],
] as const;

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="shell">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link className="wordmark" href="/">Msambili <span className="grad-text">Ndaga</span></Link>
          <p>Developer Advocate, API Security Specialist, and Agentic AI Security researcher sharing my work, writing, and community journey from {profile.location}.</p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <nav className="footer-links" aria-label="Footer">{navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        </div>
        <div>
          <p className="footer-label">Connect</p>
          <div className="footer-links">
            {profile.socials.filter(social => !social.href.startsWith('mailto:')).map(social => <a key={social.href} href={social.href} target="_blank" rel="noreferrer">{social.label}<ArrowUpRight size={13}/></a>)}
            <a href={`mailto:${profile.email}`}><Mail size={13}/>Email</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Msambili Ndaga · Built with Next.js</span>
        <span className="status"><i aria-hidden="true"/>All systems operational</span>
      </div>
    </div>
  </footer>;
}
