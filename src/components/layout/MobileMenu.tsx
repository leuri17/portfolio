'use client';

import { Menu01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useRef, type KeyboardEvent } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { navLinks, prefixed, socialLinks } from './Navbar';

/** A native disclosure, so the phone menu opens without JavaScript. */
const MobileMenu = ({ hrefPrefix = '' }: { hrefPrefix?: string }) => {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  const close = () => detailsRef.current?.removeAttribute('open');

  const handleKeyDown = (event: KeyboardEvent<HTMLDetailsElement>) => {
    if (event.key !== 'Escape') return;
    close();
    summaryRef.current?.focus();
  };

  return (
    <details ref={detailsRef} onKeyDown={handleKeyDown} className="relative md:hidden">
      <summary
        ref={summaryRef}
        aria-label="Menu"
        className={cn(
          buttonVariants({ variant: 'outline', size: 'icon-lg' }),
          'size-11 list-none [&::-webkit-details-marker]:hidden'
        )}
      >
        <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} className="size-5" aria-hidden="true" />
      </summary>

      <nav aria-label="Mobile">
        <ul className="absolute top-full right-0 z-50 mt-2 w-52 border border-rule-strong bg-background p-1">
          {[...navLinks, ...socialLinks].map((link) => {
            const external = link.href.startsWith('http');

            return (
              <li key={link.href}>
                <a
                  href={prefixed(link.href, hrefPrefix)}
                  download={link.download}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  onClick={close}
                  className="flex min-h-11 items-center px-3 text-sm text-muted-foreground hover:bg-plate hover:text-foreground"
                >
                  {link.label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </details>
  );
};

export default MobileMenu;
