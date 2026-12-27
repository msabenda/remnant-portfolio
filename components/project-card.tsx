import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import type { Project } from '@/lib/content';
import { GitHubIcon } from './brand-icons';

/** Screenshot when one exists, otherwise a glowing titled cover. */
export function ProjectCover({ project, sizes, priority = false, className = 'project-cover' }: { project: Project; sizes: string; priority?: boolean; className?: string }) {
  if (project.image) return <div className={`project-cover ${className}`}><Image src={project.image} alt={`Screenshot of ${project.title}`} fill sizes={sizes} priority={priority}/></div>;
  return <div className={`project-cover ${className} placeholder`} aria-hidden="true"><span><ShieldCheck size={34}/>{project.title}</span></div>;
}

/** Neon case-study card: the title links to the case study; GitHub and demo links sit above the card link. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <article className="project-card card tilt reveal">
    <p className="kicker"><i>{String(index + 1).padStart(2, '0')}</i>{project.label}</p>
    <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
    <p>{project.description}</p>
    <dl className="case-facts">
      <div><dt>Problem</dt><dd>{project.problem}</dd></div>
      <div><dt>My role</dt><dd>{project.role}</dd></div>
      {project.outcome && <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>}
    </dl>
    <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    <div className="project-links">
      <Link href={`/projects/${project.slug}`}>Case study <ArrowRight size={15}/></Link>
      {project.repo && <a href={project.repo} target="_blank" rel="noreferrer"><GitHubIcon size={15}/>GitHub</a>}
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}
    </div>
  </article>;
}
