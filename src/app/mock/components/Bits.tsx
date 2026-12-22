import type { AnchorHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

import type { MockProject } from '../mockData';

const isExternal = (href: string = '') => /^https?:\/\//.test(href);

/** An external link opens in a new tab, without giving the new tab a handle on this one. */
export const newTabProps = (href: string) => (isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode };

const ExternalHint = ({ href }: { href: string }) =>
  isExternal(href) ? <span className="sr-only">(opens in a new tab)</span> : null;

export const PrimaryLink = ({ className, children, href, ...rest }: LinkProps) => (
  <a {...rest} {...newTabProps(href)} href={href} className={cn('m-btn m-btn-primary', className)}>
    {children}
    <ExternalHint href={href} />
  </a>
);

export const QuietLink = ({ className, children, href, ...rest }: LinkProps) => (
  <a {...rest} {...newTabProps(href)} href={href} className={cn('m-btn m-btn-quiet', className)}>
    {children}
    <ExternalHint href={href} />
  </a>
);

export const TextLink = ({ className, children, href, ...rest }: LinkProps) => (
  <a {...rest} {...newTabProps(href)} href={href} className={cn('m-link', className)}>
    {children}
    <ExternalHint href={href} />
  </a>
);

/** Kind, then status and year, in mono. The one separator sits inside an unbreakable pair. */
export const Meta = ({
  project,
  className,
  stacked = false,
  year = true,
}: {
  project: MockProject;
  className?: string;
  /** Two lines every time, so a row of these keeps one baseline. */
  stacked?: boolean;
  /** Off for a row that already carries the year in its own column. */
  year?: boolean;
}) => (
  <p
    className={cn(
      'm-label flex flex-wrap items-center gap-x-3 gap-y-0.5',
      stacked && 'flex-col items-start',
      className
    )}
  >
    <span>{project.kindLabel}</span>
    {year ? (
      <span className="whitespace-nowrap">
        {project.statusLabel}
        <span aria-hidden="true"> · </span>
        {project.year}
      </span>
    ) : (
      <>
        <span aria-hidden="true">·</span>
        <span>{project.statusLabel}</span>
      </>
    )}
  </p>
);

/** A mono sentence-case label. It is the section's heading, never a kicker above one. */
export const SectionLabel = ({
  id,
  className,
  note,
  children,
}: {
  id: string;
  className?: string;
  note?: ReactNode;
  children: ReactNode;
}) => (
  <div
    className={cn(
      'flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-(--rule-strong) pb-3',
      className
    )}
  >
    <h2 id={id} className="m-label text-foreground">
      {children}
    </h2>
    {note && <p className="m-label">{note}</p>}
  </div>
);

export const Chips = ({ tech, className }: { tech: string[]; className?: string }) => {
  const pairs = Array.from({ length: Math.ceil(tech.length / 2) }, (_, index) => tech.slice(index * 2, index * 2 + 2));

  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {pairs.map((pair) => (
        <li key={pair.join('|')} className="flex gap-1.5" translate="no">
          {pair.map((item) => (
            <span key={item} className="m-chip">
              {item}
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
};
