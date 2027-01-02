'use client';

import Image from 'next/image';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { gallery, type GalleryItem } from '@/lib/profile-data';

const groups = ['Neurotech Africa', 'Speaking engagements', 'APICon Tanzania', 'Training and Events attended', 'DIT–CEBOT Horizons Alliance', 'DIT Cybersecurity Club', 'TCRA Cyberchampions 2026', 'Cyber Champions 2026'] as const;

export function GalleryCard({ item, onOpen, sizes, showLink = false }: { item: GalleryItem; onOpen: (item: GalleryItem) => void; sizes: string; showLink?: boolean }) {
  return <figure className="gallery-item reveal">
    <div className={`gallery-media gallery-${item.format ?? 'standard'}`}>
      <Image src={item.src!} alt={item.alt} fill sizes={sizes}/>
      <button type="button" className="gallery-zoom" aria-label={`View larger: ${item.title}`} onClick={() => onOpen(item)}><Expand size={15}/></button>
    </div>
    <figcaption>
      <div>
        <strong>{item.title}</strong>
        <span>{item.context}</span>
        {showLink && item.href && <a className="instagram-link" href={item.href} target="_blank" rel="noreferrer">View on Instagram <ArrowUpRight size={13}/></a>}
      </div>
      {item.date && <time>{item.date}</time>}
    </figcaption>
  </figure>;
}

export function useLightbox() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<GalleryItem | null>(null);
  const open = (item: GalleryItem) => { setActive(item); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  const lightbox = <dialog ref={dialog} className="lightbox" aria-label={active?.title ?? 'Image viewer'} onClick={event => { if (event.target === event.currentTarget) close(); }} onClose={() => setActive(null)}>
    {active && <figure>
      {/* eslint-disable-next-line @next/next/no-img-element -- natural size inside the viewer */}
      <img src={active.src} alt={active.alt}/>
      <figcaption>{active.title}<span>{active.group}{active.date ? ` · ${active.date}` : ''}</span></figcaption>
    </figure>}
    <button type="button" className="icon-button lightbox-close" aria-label="Close image viewer" onClick={close}><X size={18}/></button>
  </dialog>;
  return { open, lightbox };
}

export function ProfileGallery() {
  const [filter, setFilter] = useState<string>('All');
  const { open, lightbox } = useLightbox();
  const items = gallery.filter(item => item.src && (filter === 'All' ? groups.includes(item.group as typeof groups[number]) : item.group === filter));
  const count = (group: string) => gallery.filter(item => item.group === group).length;

  return <>
    <div className="gallery-filters reveal" role="group" aria-label="Filter gallery">
      {['All', ...groups].map(group => <button key={group} type="button" className="pill" aria-pressed={filter === group} onClick={() => setFilter(group)}>
        {group}<span className="count">{String(group === 'All' ? groups.reduce((total, name) => total + count(name), 0) : count(group)).padStart(2, '0')}</span>
      </button>)}
    </div>
    <div className="gallery-masonry" key={filter}>
      {items.map((item, index) => <GalleryCard key={`${item.title}-${index}`} item={item} onOpen={open} sizes="(max-width: 760px) 100vw, (max-width: 1280px) 45vw, 30vw" showLink/>)}
    </div>
    {lightbox}
  </>;
}
