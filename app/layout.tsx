import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { SiteSidebar } from '@/components/site-sidebar';
import { SiteFooter } from '@/components/site-footer';
import { Effects } from '@/components/effects';
import { cvHref } from '@/lib/cv';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Msambili Ndaga  -  API Security, DevRel & Agentic AI', template: '%s · Msambili Ndaga' },
  description: 'Community Lead of APICon Tanzania, cybersecurity professional, API security specialist, developer advocate, and agentic AI security researcher.',
  openGraph: { title: 'Msambili Ndaga', description: 'Securing the APIs and AI agents shaping Africa’s digital future.', type: 'website', url: '/', siteName: 'Msambili Ndaga', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

// Runs before first paint: applies the saved theme and enables reveal styles.
const preload = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');var r=t==='light'?'light':t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):'dark';d.dataset.theme=r;d.style.colorScheme=r;}catch(e){}d.classList.add('js');})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="dark" className={`${inter.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: preload }}/></head>
    <body>
      <ThemeProvider>
        <a className="skip-link" href="#content">Skip to content</a>
        <Effects/>
        <SiteSidebar cv={cvHref()}/>
        <div className="app-main">
          <main id="content">{children}</main>
          <SiteFooter/>
        </div>
      </ThemeProvider>
    </body>
  </html>;
}
