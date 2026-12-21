import './mock.css';

import type { Metadata } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';

import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
});

export const metadata: Metadata = {
  title: 'Phase 3 mock',
  robots: { index: false, follow: false },
  alternates: { canonical: '/mock' },
};

export default function MockLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={cn(geist.variable, geistMono.variable, instrumentSerif.variable)}>{children}</div>;
}
