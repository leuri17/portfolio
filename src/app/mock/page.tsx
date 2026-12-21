import type { Viewport } from 'next';

import { MockBar } from './components/MockBar';
import { MockShell } from './components/MockShell';

export const metadata = { title: 'Mock: directions' };
export const viewport: Viewport = { themeColor: '#18130D' };

const pages = [
  {
    name: 'Timetable',
    href: '/mock/timetable',
    thesis:
      'Whatever is data sits in aligned columns: years, kind, status, scope. A project runs as a route with three stops.',
  },
  {
    name: 'Notebook',
    href: '/mock/notebook',
    thesis:
      'A margin column carries mono notes beside the work, and the 12-column grid is drawn as the ruling of the page.',
  },
  {
    name: 'Contact sheet',
    href: '/mock/contact-sheet',
    thesis:
      'Strict frames between two ruled edges, one rule weight throughout. The accent marks the active frame only.',
  },
];

export default function MockIndexPage() {
  return (
    <MockShell ground="warm">
      <div className="m-wrap max-w-3xl py-12 md:py-20">
        <h1 className="m-display text-5xl sm:text-6rem">Phase 3 mock</h1>
        <p className="mt-5 max-w-[55ch] text-lg text-muted-foreground">
          Three directions for the header, hero, work and services: the same tokens, different compositions. Nothing
          here&nbsp;is&nbsp;merged.
        </p>

        <ul className="mt-10 border-t border-(--rule-strong)">
          {pages.map((page) => (
            <li key={page.href} className="border-b border-(--rule) py-5">
              <a href={page.href} className="m-display text-3xl hover:text-(--brand-text) sm:text-4xl">
                {page.name}
              </a>
              <p className="mt-2 max-w-[60ch] text-muted-foreground">{page.thesis}</p>
            </li>
          ))}
        </ul>

        <p className="m-label mt-6">
          Every page takes <span className="m-mono text-foreground">?ground=warm</span>,{' '}
          <span className="m-mono text-foreground">cool</span> or{' '}
          <span className="m-mono text-foreground">neutral</span> to compare the three grounds.
        </p>
      </div>

      <MockBar page="/mock" wrapClassName="m-wrap" />
    </MockShell>
  );
}
