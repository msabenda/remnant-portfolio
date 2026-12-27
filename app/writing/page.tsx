import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import { SectionHead } from '@/components/section-head';
import { articles } from '@/lib/content';

export const metadata = {
  title: 'Writing',
  description: 'Articles by Msambili Ndaga on API security, prompt injection, zero trust, DevSecOps, and securing AI agents.',
};

const longDate = (date: string) => new Date(date).toLocaleDateString('en', { day: '2-digit', month: 'long', year: 'numeric' });

export default function Page() {
  const [featured, ...more] = articles.slice().reverse();

  return <PageShell index="Writing · Field notes" ghost="Notes" title="Field notes for" accent="builders." intro="Practical writing about APIs, software trust, AI systems, and security practices that survive contact with production.">
    <article className="writing-feature card reveal">
      <Link href={`/writing/${featured.slug}`} className="writing-feature-image" tabIndex={-1} aria-hidden="true">
        <Image src={featured.image} alt="" fill priority sizes="(max-width: 1080px) 100vw, 50vw"/>
        <span>Latest field note</span>
      </Link>
      <div className="writing-feature-copy">
        <div className="post-meta"><span>{featured.category}</span><time dateTime={featured.date}>{longDate(featured.date)}</time></div>
        <h2><Link href={`/writing/${featured.slug}`}>{featured.title}</Link></h2>
        <p>{featured.description}</p>
        <Link className="btn btn-primary" href={`/writing/${featured.slug}`}>Read article <ArrowRight size={16}/></Link>
      </div>
    </article>

    <section className="page-block">
      <SectionHead eyebrow="The notebook" title={<>More from <em>the field</em></>} action={<span className="tl-date">{String(more.length).padStart(2, '0')} articles</span>}/>
      <div className="blog-grid">
        {more.map(article => <Link className="blog-card card reveal" href={`/writing/${article.slug}`} key={article.slug}>
          <div className="blog-card-img"><Image src={article.image} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1280px) 45vw, 28vw"/></div>
          <div className="blog-card-body">
            <div className="post-meta"><span>{article.category}</span><time dateTime={article.date}>{new Date(article.date).toLocaleDateString('en', { month: 'short', year: 'numeric' })}</time></div>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <span className="read">Read note <ArrowRight size={15}/></span>
          </div>
        </Link>)}
      </div>
    </section>
  </PageShell>;
}
