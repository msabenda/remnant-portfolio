import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { articles } from '@/lib/content';
import { renderPost } from '@/lib/markdown';
import { assetPath } from '@/lib/paths';
import { ArticleInteractions } from '@/components/article-interactions';

export function generateStaticParams() {
  return articles.map(article => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) return {};
  // Link previews (WhatsApp, LinkedIn, X...) only accept JPG/PNG/GIF; other covers fall back to the site card.
  const previewable = /\.(jpe?g|png|gif)$/i.test(article.image);
  const images = previewable
    ? [{ url: article.image, alt: article.title }]
    : [{ url: assetPath('/opengraph-image.png'), width: 1200, height: 630, alt: 'Msambili Ndaga' }];
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: { type: 'article', url: `/writing/${article.slug}`, title: article.title, description: article.description, publishedTime: article.date, authors: ['Msambili Ndaga'], siteName: 'Msambili Ndaga', images },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description, images },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();

  const body = await renderPost(slug);
  const wordCount = body.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 220));
  const articleIndex = articles.findIndex(item => item.slug === slug);
  const nextArticle = articles[(articleIndex + 1) % articles.length];

  return <>
    <header className="article-hero">
      <div className="article-hero-inner shell">
        <Link className="article-back" href="/writing"><ArrowLeft size={15}/> All writing</Link>
        <div className="post-meta article-meta"><span>{article.category}</span><time dateTime={article.date}>{new Date(article.date).toLocaleDateString('en', { day: '2-digit', month: 'long', year: 'numeric' })}</time><span>{readingMinutes} min read</span></div>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <div className="article-author"><span>MN</span><div><strong>Msambili Ndaga</strong><small>API Security and Developer Advocacy</small></div></div>
      </div>
    </header>

    <div className="reading-layout shell">
      <aside className="reading-rail"><span>FIELD NOTE</span><strong className="grad-text">{String(articleIndex + 1).padStart(2, '0')}</strong><i/></aside>
      <article className="reading-prose" dangerouslySetInnerHTML={{ __html: body }}/>
      <ArticleInteractions slug={slug}/>
    </div>

    <div className="shell"><nav className="next-article card" aria-label="Continue reading">
      <div><p className="eyebrow">Continue reading</p><h2>{nextArticle.title}</h2></div>
      <Link className="btn btn-primary" href={`/writing/${nextArticle.slug}`}>Next article <ArrowRight size={16}/></Link>
    </nav></div>
  </>;
}
