import { Menu01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { site } from '@/data/site';
import { cn } from '@/lib/utils';

import { newTabProps, PrimaryLink } from './Bits';
import { Mark } from './Mark';

const menuLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'CV', href: '/cv.pdf' },
  { label: 'GitHub', href: site.socials.github },
  { label: 'LinkedIn', href: site.socials.linkedin },
];

/** The status line, the signature element. Step 4 makes the time live; here it is one fixed reading. */
export const StatusStrip = ({ wrapClassName }: { wrapClassName: string }) => (
  <div className="border-b border-(--rule-strong)">
    <p className={cn('m-label flex flex-wrap items-center gap-x-3 gap-y-1 py-2 md:gap-x-4', wrapClassName)}>
      <span className="flex items-center gap-2">
        <span className="m-dot" aria-hidden="true" />
        <span className="m-mono text-foreground">14:32</span>
        {site.location}
      </span>
      <span>
        <span aria-hidden="true" className="hidden md:inline">
          ·&nbsp;
        </span>
        {site.availability.roles}
      </span>
      <span>
        <span aria-hidden="true" className="hidden md:inline">
          ·&nbsp;
        </span>
        {site.availability.freelance}
      </span>
      <span className="m-todo">
        <span aria-hidden="true" className="hidden md:inline">
          ·&nbsp;
        </span>
        Now:&nbsp;
        <span className="sr-only md:not-sr-only">TODO(leuri)</span>
        <span
          aria-hidden="true"
          className="inline-block w-14 border-b border-dashed border-(--brand-text) align-baseline md:hidden"
        />
      </span>
    </p>
  </div>
);

export const HeaderRow = ({
  wrapClassName,
  markOnlyOnPhone = false,
}: {
  wrapClassName: string;
  /** For a header too narrow for the wordmark beside the button and the menu. */
  markOnlyOnPhone?: boolean;
}) => (
  <header className={cn('flex items-center justify-between gap-3 py-4', wrapClassName)}>
    <a href="#top" className="flex items-center gap-3 text-base font-medium">
      <Mark />
      <span className={cn(markOnlyOnPhone && 'max-md:sr-only')}>{site.alternateName}</span>
    </a>

    <nav aria-label="Primary" className="hidden items-center gap-7 text-sm md:flex">
      {menuLinks.slice(0, 3).map((link) => (
        <a key={link.href} href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
          {link.label}
        </a>
      ))}
    </nav>

    <div className="flex items-center gap-3">
      <PrimaryLink href="#services" className="max-sm:px-3">
        Start a project
      </PrimaryLink>

      <details className="relative md:hidden">
        <summary className="m-btn m-btn-quiet w-11 px-0" aria-label="Menu">
          <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} className="size-5" aria-hidden="true" />
        </summary>
        <ul className="absolute top-full right-0 z-10 mt-2 w-52 border border-(--rule-strong) bg-(--background) p-2">
          {menuLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} {...newTabProps(link.href)} className="block px-3 py-2 text-sm hover:bg-(--plate)">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </div>
  </header>
);
