import Link from 'next/link';

export const metadata = { title: 'Page not found', description: 'The page you were looking for does not exist.' };

export default function NotFound() {
  return <div className="notfound shell">
    <div>
      <p className="eyebrow">Route not found</p>
      <h1 className="grad-text">404</h1>
      <p>Trust boundary missed. The requested route does not exist.</p>
      <div className="actions"><Link className="btn btn-primary" href="/">Return home</Link><Link className="btn" href="/contact">Report it</Link></div>
    </div>
  </div>;
}
