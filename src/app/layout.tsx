import './globals.css';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { Toaster } from 'sonner';
import { availabilityLine, site } from '@/data/site';
import { andList } from '@/lib/text';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  // No section uses the display face until Step 5, so it downloads on first use instead of preloading.
  preload: false,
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

const personId = `${site.url}/#person`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: site.name,
      alternateName: site.alternateName,
      description: site.bio,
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
        <div className="flex flex-col items-center">
          <main className="w-full max-w-5xl px-6">{children}</main>
          <Toaster position="top-center" theme="dark" richColors={true} />
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
