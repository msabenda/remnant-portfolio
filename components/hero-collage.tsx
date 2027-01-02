'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { assetPath } from '@/lib/paths';
import { gallery } from '@/lib/profile-data';

// The current favourites lead; the rest of the Gallery follows in its own order.
const featured = [
  { src: assetPath('/profile/msambili-ndaga.jpg'), alt: 'Portrait of Msambili Ndaga', caption: 'Msambili Ndaga', face: true },
  { src: assetPath('/gallery/apicon-speaking1.webp'), alt: 'Msambili Ndaga speaking on stage at APICon 2026', caption: 'APICon · 2026' },
  { src: assetPath('/gallery/developer-advocate-snippe.webp'), alt: 'Msambili Ndaga at Neurotech Africa', caption: 'Neurotech Africa' },
  { src: assetPath('/gallery/speaker-aws.webp'), alt: 'Msambili Ndaga speaking at the AWS Student Builder Group', caption: 'AWS Student Builders' },
  { src: assetPath('/gallery/speaker-gdg.webp'), alt: 'Msambili Ndaga presenting at a Google Developer Groups event', caption: 'GDG · Speaker' },
  { src: assetPath('/gallery/dit-cyber-club-1.webp'), alt: 'Msambili Ndaga speaking at a DIT cybersecurity event', caption: 'Cyber Club DIT' },
  { src: assetPath('/gallery/apisec-speaking.webp'), alt: 'Presenting the APIsec University certification path', caption: 'APIsec path' },
  { src: assetPath('/gallery/dit-cybersecurity-summit-2026.webp'), alt: 'Hosting the DIT Cybersecurity Summit 2026', caption: 'Cyber Summit · 2026' },
  { src: assetPath('/gallery/tcra-cyberchampions-2026-1.webp'), alt: 'TCRA Cyberchampions 2026 recognition', caption: 'TCRA Cyberchampions' },
  { src: assetPath('/gallery/apicon-all.webp'), alt: 'APICon Tanzania 2026 attendees and organisers', caption: 'APICon community' },
];

const photos = [
  ...featured,
  ...gallery
    .filter((item): item is typeof item & { src: string } => Boolean(item.src) && !featured.some(photo => photo.src === item.src))
    .map(item => ({ src: item.src, alt: item.alt, caption: item.title, face: false })),
];

const INTERVAL = 3600;

/**
 * Revolving collage: photos rotate through three positions (feature, top, bottom),
 * with the rest waiting behind. Pauses on hover, focus, hidden tabs, and for reduced motion.
 */
export function HeroCollage() {
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    // Reduced motion: no autoplay; the arrows still work.
    if (!playing || hovered || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => { if (!document.hidden) setTurn(t => t + 1); }, INTERVAL);
    return () => window.clearInterval(id);
  }, [playing, hovered]);

  const count = photos.length;
  const front = ((turn % count) + count) % count;
  const slotOf = (index: number) => (index - front + count) % count; // 0 feature, 1 top, 2 bottom, 3+ waiting

  return <div
    className="hero-collage revolving reveal"
    // A data attribute, not a class: changing className would wipe the `in` class the reveal effect adds.
    data-playing={playing && !hovered ? '' : undefined}
    aria-roledescription="carousel"
    aria-label="Moments from Msambili Ndaga’s work"
    onPointerEnter={() => setHovered(true)}
    onPointerLeave={() => setHovered(false)}
    onFocus={() => setHovered(true)}
    onBlur={() => setHovered(false)}
  >
    {photos.map((photo, index) => {
      const slot = slotOf(index);
      return <figure key={photo.src} className={`slot slot-${Math.min(slot, 3)}${photo.face ? ' face' : ''}`} aria-hidden={slot > 2}>
        {/* Blurred copy fills the frame so the real photo can be shown whole, without cropping. */}
        {!photo.face && <span className="slot-fill" style={{ backgroundImage: `url(${photo.src})` }} aria-hidden="true"/>}
        <Image src={photo.src} alt={slot === 0 ? photo.alt : ''} fill priority={index < 3} sizes="(max-width: 1080px) 60vw, 26vw"/>
        <figcaption>{photo.caption}</figcaption>
      </figure>;
    })}
    <span className="orbit" aria-hidden="true"/>
    <div className="collage-controls">
      <button type="button" aria-label="Previous photo" onClick={() => setTurn(t => t - 1)}><ChevronLeft size={15}/></button>
      <button type="button" aria-label={playing ? 'Pause rotation' : 'Play rotation'} onClick={() => setPlaying(p => !p)}>{playing ? <Pause size={13}/> : <Play size={13}/>}</button>
      <button type="button" aria-label="Next photo" onClick={() => setTurn(t => t + 1)}><ChevronRight size={15}/></button>
      <span className="collage-index" aria-live="polite">{String(front + 1).padStart(2, '0')} — {String(count).padStart(2, '0')}</span>
      <span className="collage-timer" key={turn} aria-hidden="true"/>
    </div>
  </div>;
}
