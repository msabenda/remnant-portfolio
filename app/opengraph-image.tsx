import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = 'force-static';
export const alt = 'Msambili Ndaga, Developer Advocate and API Security Specialist';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const photo = await readFile(join(process.cwd(), 'public/profile/msambili-ndaga.jpg'));
  const src = `data:image/jpeg;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', background: '#ffffff', fontFamily: 'Georgia, serif' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 72px', borderTop: '12px solid #0b5fd0' }}>
        <div style={{ fontSize: 24, letterSpacing: 4, color: '#0b5fd0', fontFamily: 'sans-serif', fontWeight: 700 }}>DEVELOPER ADVOCATE · API SECURITY</div>
        <div style={{ marginTop: 24, fontSize: 84, fontWeight: 700, color: '#0b1320', lineHeight: 1.05 }}>Msambili Ndaga</div>
        <div style={{ marginTop: 28, fontSize: 32, color: '#475467', fontFamily: 'sans-serif', lineHeight: 1.4 }}>Helping developers build APIs and AI systems that are useful, scalable, and secure.</div>
        <div style={{ marginTop: 40, fontSize: 24, color: '#5b6778', fontFamily: 'sans-serif' }}>Community Lead, APICon Tanzania · Cybersecurity Professional</div>
      </div>
      <img src={src} alt="" width={420} height={630} style={{ objectFit: 'cover', objectPosition: 'center top' }}/>
    </div>,
    size,
  );
}
