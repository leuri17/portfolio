import './globals.css';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { Toaster } from 'sonner';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import StatusStrip from '@/components/layout/StatusStrip';
import MotionProvider from '@/components/motion/MotionProvider';
import { availabilityLine, site } from '@/data/site';
import { personId } from '@/lib/structured-data';
import { andList } from '@/lib/text';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.alternateName} — ${site.jobTitle}`,
    template: '%s — Leuri Alonso',
  },
  description: `${site.jobTitle} in ${site.location} building web apps with ${andList(site.knowsAbout)}. ${availabilityLine}.`,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'Leuri Alonso',
  },
  twitter: {
    card: 'summary_large_image',
  },
  authors: [{ name: 'Leuri Alonso', url: site.url }],
  creator: 'Leuri Alonso',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E0F11',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: site.name,
      alternateName: site.alternateName,
      description: site.bio,
      image: `${site.url}${site.portrait.src}`,
      jobTitle: site.jobTitle,
      worksFor: { '@type': 'Organization', name: site.employer },
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.location,
        addressCountry: site.country,
      },
      knowsLanguage: site.languages,
      knowsAbout: site.knowsAbout,
      sameAs: [site.socials.github, site.socials.linkedin],
      url: site.url,
    },
    {
      '@type': 'WebSite',
      name: site.alternateName,
      url: site.url,
      inLanguage: 'en',
      author: { '@id': personId },
      publisher: { '@id': personId },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn('dark font-sans', geist.variable, geistMono.variable, instrumentSerif.variable)}>
      <body className="bg-background text-foreground antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:border focus:border-rule-strong focus:bg-background focus:px-3 focus:py-2 focus:text-sm"
          >
            Skip to content
          </a>
          <div id="top" className="sheet flex min-h-dvh flex-col">
            <StatusStrip />
            <Header />
            <main id="main" tabIndex={-1} className="band flex-1 focus-visible:outline-none">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster position="top-center" theme="dark" richColors={true} />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
