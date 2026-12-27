import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import { ProfileGallery } from '@/components/profile-gallery';

export const metadata = {
  title: 'Gallery',
  description: 'Photos from APICon Tanzania, Cyber Club DIT, TCRA Cyberchampions, and other events Msambili Ndaga has spoken at, hosted, or competed in.',
};

export default function GalleryPage() {
  return <PageShell index="Achievements / Gallery" ghost="Gallery" title="Moments from" accent="the field." intro="Technical education, cybersecurity competitions, community leadership, and the people behind the work.">
    <p className="reveal" style={{ margin: '0 0 34px' }}><Link className="text-link" href="/achievements"><ArrowLeft size={15}/> Back to achievements</Link></p>
    <ProfileGallery/>
  </PageShell>;
}
