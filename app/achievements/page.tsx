import { PageShell } from '@/components/page-shell';
import { Certifications } from '@/components/certifications';
import { GalleryPreview } from '@/components/gallery-preview';
import { ProfileRecord } from '@/components/profile-record';
import { SectionHead } from '@/components/section-head';

export const metadata = {
  title: 'Achievements',
  description: 'Certifications, awards, education, and community recognition for Msambili Ndaga, including ASCP, CARTA, and TCRA Cyberchampions.',
};

export default function Page() {
  return <PageShell index="Profile · Achievements" ghost="Record" title="Learning, leadership, and" accent="recognition." intro="A focused record of accomplishments, education, credentials, events, skills, and community moments.">
    <section className="page-block">
      <SectionHead eyebrow="Certifications" ghost="Verified" title={<>Professional <em>credentials</em>.</>}/>
      <Certifications/>
    </section>
    <section className="page-block">
      <SectionHead eyebrow="Profile record" title={<>Accomplishments, events, education, and <em>certificates</em>.</>}/>
      <ProfileRecord/>
    </section>
    <section className="page-block">
      <SectionHead eyebrow="In the field" ghost="Field" title={<>Community and <em>competition</em> moments.</>}/>
      <GalleryPreview/>
    </section>
  </PageShell>;
}
