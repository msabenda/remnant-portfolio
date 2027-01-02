import Link from 'next/link';
import { ArrowRight, BadgeCheck, Briefcase, Languages, MapPin, ShieldHalf, UserRound } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import { SectionHead } from '@/components/section-head';
import { Timeline } from '@/components/timeline';
import { credentials, profile, roles } from '@/lib/content';
import { keySkills, languages } from '@/lib/profile-data';

export const metadata = {
  title: 'About',
  description: 'About Msambili Ndaga: Developer Advocate at NEUROTECH AFRICA, Community Lead of APICon Tanzania, cybersecurity professional, and API and agentic AI security researcher in Dar es Salaam.',
};

export default function Page() {
  return <PageShell index="About · Msambili Ndaga" ghost="About" title="Developer advocacy meets" accent="API security." intro="Helping developers build secure, scalable API applications through better developer experience, practical education, and secure-by-design engineering.">
    <div className="about-grid">
      <aside className="profile-card card reveal">
        <h2>Msambili Ndaga</h2>
        <p>Developer Advocate 🥑 · Security researcher</p>
        <ul className="profile-meta">
          <li><MapPin size={16}/>{profile.location}</li>
          <li><Briefcase size={16}/>Developer Advocate, NEUROTECH AFRICA</li>
          <li><ShieldHalf size={16}/>API &amp; Agentic AI Security</li>
          <li><UserRound size={16}/>Community Lead, APICon Tanzania</li>
          {credentials.map(item => <li key={item}><BadgeCheck size={16}/>{item}</li>)}
        </ul>
        <p className="label">Key skills</p>
        <div className="pill-cloud">{keySkills.map(skill => <span key={skill}>{skill}</span>)}</div>
        <p className="label"><Languages size={12} style={{ verticalAlign: '-1px' }}/> Languages</p>
        {languages.map(language => <div className="lang-row" key={language.name}>{language.name}<span>{language.level}</span></div>)}
      </aside>

      <div className="prose">
        <section className="story-block reveal">
          <p className="eyebrow">Profile</p>
          <h2>Building technology people can use and <span className="grad-text">trust</span>.</h2>
          <p>I’m a <strong>Developer Advocate 🥑, API Security Specialist, Agentic AI Security researcher, and Cybersecurity Professional</strong> based in Dar es Salaam, Tanzania. At <strong>NEUROTECH AFRICA</strong>, I help developers integrate platforms such as Snippe and Ghala through practical documentation, workshops, API support, and onboarding.</p>
          <p>I’m the <strong>Community Lead of APICon Tanzania</strong>, President of Cyber Club DIT, and a Zone Labs(CTF) Ambassador at DIT. I also contribute to the NICE Cyber Careers Community of Interest and serve in the DIT–CEBOT Horizons Alliance. Across these roles, I focus on practical security education, developer communities, and creating opportunities for people entering technology and cybersecurity.</p>
        </section>

        <section className="story-block">
          <SectionHead eyebrow="Roles" title={<>Current <em>responsibilities</em></>}/>
          <Timeline items={roles.map(role => ({ title: role.role, organization: role.organization, date: role.period, description: role.detail, logo: role.logo }))}/>
        </section>

        <div className="actions reveal">
          <Link className="btn btn-primary" href="/achievements">View achievements &amp; gallery <ArrowRight size={16}/></Link>
          <Link className="btn" href="/contact">Contact me</Link>
        </div>
      </div>
    </div>
  </PageShell>;
}
