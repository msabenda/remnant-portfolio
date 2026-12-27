'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gallery } from '@/lib/profile-data';
import { GalleryCard, useLightbox } from './profile-gallery';

const previewTitles = [
  'Speaking at APICon 2026',
  'Tanzania Cybersecurity Community Zone CTF',
  'TCRA Cyberchampions recognition',
] as const;

export function GalleryPreview() {
  const preview = previewTitles.map(title => gallery.find(item => item.title === title)!);
  const { open, lightbox } = useLightbox();

  return <>
    <div className="gallery-preview">
      {preview.map(item => <GalleryCard key={item.title} item={{ ...item, format: 'standard' }} onOpen={open} sizes="(max-width: 760px) 100vw, 30vw"/>)}
    </div>
    <Link className="btn gallery-more" href="/achievements/gallery">View the complete gallery <ArrowRight size={16}/></Link>
    {lightbox}
  </>;
}
