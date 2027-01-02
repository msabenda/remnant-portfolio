import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Award, BadgeCheck, Bot, Download, FileText, MapPin, Megaphone, ShieldHalf, Terminal as TerminalIcon, Wrench } from 'lucide-react';
import { articles, credentials, featuredProjects, profile, roles, securityStack, tools } from '@/lib/content';
import { awards } from '@/lib/profile-data';
import { assetPath } from '@/lib/paths';
import { cvHref } from '@/lib/cv';
import { HeroCollage } from '@/components/hero-collage';
import { Marquee } from '@/components/marquee';
import { NetworkCanvas } from '@/components/network-canvas';
import { ProjectCard } from '@/components/project-card';
import { Certifications } from '@/components/certifications';
import { SectionHead } from '@/components/section-head';
import { SectionRail } from '@/components/section-rail';
import { Terminal } from '@/components/terminal';
import { Timeline } from '@/components/timeline';
import { ToolGrid } from '@/components/tool-grid';
import { TypedRoles } from '@/components/typed-roles';

const heroRoles = ['Developer Advocate', 'API Security Specialist', 'Cybersecurity Professional', 'Cloud Security Practitioner', 'Agentic AI Security Researcher', 'Community Lead, APICon Tanzania'] as const;

const focus = [
  { icon: ShieldHalf, kicker: 'Break · Fix · Verify', title: 'API Security', text: 'Finding and fixing broken authorization, business-logic flaws, and identity weaknesses in modern APIs.' },
  { icon: Bot, kicker: 'Contain the agent', title: 'Agentic AI Security', text: 'Researching prompt injection, unsafe tool use, excessive agency, and security boundaries for AI agents.' },
  { icon: Megaphone, kicker: 'Make it usable', title: 'Developer Advocacy', text: 'Making complex technical ideas useful through writing, workshops, and developer communities.' },
];

const tapeSecondary = ['APICon Tanzania', 'Developer Experience', 'Threat Modeling', 'Secure by Design', 'Workshops', 'Community', 'Open Source', 'Cyber Club DIT'];

const railSections = [
  { id: 'top', label: 'Intro' },
  { id: 'focus', label: 'What I do' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'community', label: 'APICon' },
  { id: 'stack', label: 'Arsenal' },
  { id: 'terminal', label: 'Shell' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
] as const;

const latest = articles.slice().reverse().slice(0, 3);
const dateLabel = (date: string) => new Date(date).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });

export default function Home() {
  const nationalRank = awards[0]?.title.match(/^\d+/)?.[0];
  const cv = cvHref();

  return <>
    <section className="hero" id="top">
      <NetworkCanvas/>
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow reveal">Hello, world — I’m</p>
          <h1 className="reveal">Msambili <span className="grad-text">Ndaga</span></h1>
          <div className="reveal"><TypedRoles roles={heroRoles}/></div>
          <p className="hero-lead reveal">{profile.headline}</p>
          <div className="hero-chips reveal">
            {credentials.map(item => <span className="chip" key={item}><BadgeCheck size={14}/>{item}</span>)}
            <span className="chip chip-award"><Award size={14}/>Best Student Award · 2025/2026</span>
            <span className="chip"><MapPin size={14}/>{profile.location}</span>
          </div>
          <div className="hero-cta reveal">
            <Link className="btn btn-primary" href="/contact">Let&apos;s work together <ArrowRight size={16}/></Link>
            <Link className="btn" href="/projects">Explore my work</Link>
            {cv
              ? <a className="btn" href={cv} download="Msambili-Ndaga-CV.pdf"><Download size={16}/>Download CV</a>
              : <a className="btn" href={`mailto:${profile.email}?subject=${encodeURIComponent('CV request')}`}><FileText size={16}/>Request CV</a>}
          </div>
        </div>
        <HeroCollage/>
      </div>
      <p className="hero-hint" aria-hidden="true">Move your cursor through the network</p>
    </section>

    <Marquee items={securityStack} secondary={tapeSecondary}/>

    <section className="section shell" aria-label="At a glance">
      <div className="stats">
        <div className="stat card reveal"><strong className="grad-text" data-count={featuredProjects.length}>{featuredProjects.length}</strong><span>Open-source security tools</span></div>
        <div className="stat card reveal"><strong className="grad-text" data-count={articles.length}>{articles.length}</strong><span>Field notes published</span></div>
        <div className="stat card reveal"><strong className="grad-text" data-count={credentials.length}>{credentials.length}</strong><span>API security certifications</span></div>
        <div className="stat card reveal"><strong className="grad-text">{nationalRank ? `${nationalRank}nd` : 'Top 50'}</strong><span>Nationally · TCRA Cyberchampions</span></div>
      </div>
    </section>

    <section className="section shell" id="focus">
      <SectionHead eyebrow="What I do" ghost="Focus" title={<>Securing the APIs and <em>AI systems</em> developers depend on.</>}/>
      <div className="services">
        {focus.map(({ icon: Icon, kicker, title, text }, index) => <article key={title} className="service card tilt reveal">
          <div className="service-top"><span>{String(index + 1).padStart(2, '0')}</span><span className="service-icon"><Icon size={22}/></span></div>
          <p className="kicker">{kicker}</p>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>)}
      </div>
    </section>

    <section className="section shell" id="experience">
      <SectionHead eyebrow="Experience" ghost="Roles" title={<>Where I build, <em>teach</em>, and lead.</>} action={<Link className="text-link" href="/about">Read my story <ArrowUpRight size={15}/></Link>}/>
      <Timeline items={roles.map(role => ({ title: role.role, organization: role.organization, date: role.period, description: role.detail, logo: role.logo }))}/>
    </section>

    <section className="section shell" id="projects">
      <SectionHead eyebrow="Featured projects" ghost="Build" title={<>Open-source tools for <em>secure development</em>.</>} action={<Link className="text-link" href="/projects">View all projects <ArrowUpRight size={15}/></Link>}/>
      <div className="project-grid">
        {featuredProjects.slice(0, 4).map((project, index) => <ProjectCard key={project.slug} project={project} index={index}/>)}
      </div>
    </section>

    <section className="section shell" id="certifications">
      <SectionHead eyebrow="Certifications" ghost="Verified" title={<>API and AI security <em>credentials</em>.</>} action={<Link className="text-link" href="/achievements">Full record <ArrowUpRight size={15}/></Link>}/>
      <Certifications limit={6}/>
    </section>

    <section className="section shell" id="community">
      <article className="feature-card card reveal">
        <div className="feature-media"><Image src={assetPath('/gallery/apicon-all.webp')} alt="APICon Tanzania 2026 attendees and organisers in a group photograph" fill sizes="(max-width: 1080px) 100vw, 45vw"/></div>
        <div className="feature-body">
          <p className="eyebrow">Community Lead</p>
          <h3>Building <span className="grad-text">Tanzania’s API community</span>.</h3>
          <p>As Community Lead of APICon Tanzania, I help advance API Security, DevSecOps, software engineering, and practical collaboration across the regional developer ecosystem.</p>
          <div className="actions" style={{ marginTop: 8 }}>
            <Link className="btn btn-primary" href="/achievements/gallery">See APICon 2026 <ArrowRight size={16}/></Link>
            <Link className="btn" href="/contact">Partner with APICon</Link>
          </div>
        </div>
      </article>
    </section>

    <section className="section shell" id="stack">
      <SectionHead eyebrow="Arsenal" ghost="Stack" title={<>Tools and standards from <em>integration to assurance</em>.</>}/>
      <div className="toolbox">
        <div className="tool-panel card reveal"><h3><Wrench size={15}/>Tools &amp; technologies</h3><ToolGrid tools={tools}/></div>
        <div className="tool-panel card reveal"><h3><ShieldHalf size={15}/>API security stack</h3><div className="pill-cloud">{securityStack.map(item => <span key={item}>{item}</span>)}</div></div>
      </div>
    </section>

    <section className="section shell" id="terminal">
      <SectionHead center eyebrow="Interactive shell" ghost="Shell" title={<>Explore from the <em>command line</em>.</>} lead={<>Try <code>whoami</code>, <code>projects</code>, <code>neofetch</code>, or <code>cd contact</code>. <TerminalIcon size={14} style={{ verticalAlign: '-2px' }}/></>}/>
      <Terminal/>
    </section>

    <section className="section shell" id="writing">
      <SectionHead eyebrow="Latest writing" ghost="Notes" title={<>Field notes for people <em>building modern systems</em>.</>} action={<Link className="text-link" href="/writing">All writing <ArrowUpRight size={15}/></Link>}/>
      <div className="blog-grid">
        {latest.map(article => <Link href={`/writing/${article.slug}`} key={article.slug} className="blog-card card reveal">
          <div className="blog-card-img"><Image src={article.image} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1280px) 45vw, 28vw"/></div>
          <div className="blog-card-body">
            <div className="post-meta"><span>{article.category}</span><time dateTime={article.date}>{dateLabel(article.date)}</time></div>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <span className="read">Read note <ArrowRight size={15}/></span>
          </div>
        </Link>)}
      </div>
    </section>

    <section className="section shell" id="contact">
      <div className="cta-card card reveal">
        <p className="eyebrow">Let’s connect</p>
        <h2>Have an API, developer experience, or <span className="grad-text">AI security</span> challenge?</h2>
        <p>Tell me what you are building and where trust matters. I’ll reply with the clearest next step I can offer.</p>
        <div className="cta-actions">
          <Link className="btn btn-primary" href="/contact">Start a conversation <ArrowRight size={16}/></Link>
          <a className="btn" href={`mailto:${profile.email}`}>Email me directly</a>
        </div>
      </div>
    </section>
    <SectionRail sections={railSections}/>
  </>;
}
