import { ProjectCard } from '@/components/project-card';
import { PageShell } from '@/components/page-shell';
import { featuredProjects } from '@/lib/content';

export const metadata = {
  title: 'Projects',
  description: 'Open-source API security tools and secure-development training projects by Msambili Ndaga, with a case study for each.',
};

export default function ProjectsPage() {
  return <PageShell index="Work · Open source" ghost="Projects" title="Projects built for developers and" accent="security teams." intro="Practical tools for API discovery, secure code review, automated security testing, and hands-on technical learning.">
    <div className="project-grid all">
      {featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index}/>)}
    </div>
  </PageShell>;
}
