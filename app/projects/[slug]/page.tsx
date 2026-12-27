import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from '@/components/brand-icons';
import { ProjectCover } from '@/components/project-card';
import { featuredProjects } from '@/lib/content';

export function generateStaticParams() {
  return featuredProjects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find(item => item.slug === slug);
  return project ? { title: project.title, description: `${project.title}: ${project.description}`, alternates: { canonical: `/projects/${project.slug}` } } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = featuredProjects.findIndex(item => item.slug === slug);
  if (index < 0) notFound();
  const project = featuredProjects[index];
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return <>
    <header className="page-hero">
      <div className="shell">
        <p className="back-link"><Link className="text-link" href="/projects"><ArrowLeft size={15}/> All projects</Link></p>
        <p className="eyebrow">{project.label}</p>
        <h1>{project.title}</h1>
        <p className="page-intro">{project.description}</p>
      </div>
    </header>

    <div className="shell page-content">
      <ProjectCover project={project} className="case-hero-cover" sizes="(max-width: 1120px) 100vw, 1120px" priority/>

      <div className="case-layout page-block">
        <article className="prose">
          <h2>The problem</h2>
          <p>{project.problem}</p>
          <h2>What I built</h2>
          <p>{project.description}</p>
          <h2>Outcome</h2>
          {project.outcome ? <p>{project.outcome}</p> : <p className="note">Results for this project haven’t been published yet. See the repository for current status.</p>}
        </article>

        <aside className="case-aside card" aria-label="Project details">
          <dl>
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Type</dt><dd>{project.label}</dd></div>
            <div><dt>Stack</dt><dd><ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></dd></div>
          </dl>
          {project.demo && <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}
          {project.repo && <a className={project.demo ? 'btn' : 'btn btn-primary'} href={project.repo} target="_blank" rel="noreferrer"><GitHubIcon size={15}/>View on GitHub</a>}
        </aside>
      </div>

      <nav className="next-article card page-block" aria-label="Next project">
        <div><p className="eyebrow">Next project</p><h2>{next.title}</h2></div>
        <Link className="btn" href={`/projects/${next.slug}`}>Read case study <ArrowRight size={16}/></Link>
      </nav>
    </div>
  </>;
}
