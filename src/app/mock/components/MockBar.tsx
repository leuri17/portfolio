import { cn } from '@/lib/utils';

import type { Ground } from './MockShell';

const pages = [
  { name: 'Timetable', href: '/mock/timetable' },
  { name: 'Notebook', href: '/mock/notebook' },
  { name: 'Contact sheet', href: '/mock/contact-sheet' },
];

const grounds: Ground[] = ['warm', 'cool', 'neutral'];

/** Links between the variants and the three grounds, at the foot of every mock page. */
export const MockBar = ({ page, wrapClassName }: { page: string; wrapClassName?: string }) => (
  <nav
    aria-label="Mock controls"
    className={cn(
      'm-label flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-(--rule-strong) py-4',
      wrapClassName
    )}
  >
    <span className="text-foreground">Phase 3 mock</span>
    <ul className="flex flex-wrap gap-x-4">
      {pages.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            aria-current={item.href === page ? 'page' : undefined}
            className={item.href === page ? 'text-foreground underline underline-offset-4' : undefined}
          >
            {item.name}
          </a>
        </li>
      ))}
    </ul>
    <ul className="flex flex-wrap gap-x-4" aria-label="Ground">
      {grounds.map((ground) => (
        <li key={ground}>
          <a href={`${page}?ground=${ground}`} className="hover:text-foreground">
            {ground}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);
