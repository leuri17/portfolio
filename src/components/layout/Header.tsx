'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

import BrandMark from './BrandMark';
import MobileMenu from './MobileMenu';
import Navbar, { navLinks, prefixed } from './Navbar';

const sectionIds = navLinks.filter((link) => link.href.startsWith('#')).map((link) => link.href.slice(1));

const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>();

  /** Empty on the home page, where the anchors resolve in place. */
  const hrefPrefix = pathname === '/' ? '' : '/';

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-200 motion-reduce:transition-none',
        scrolled ? 'border-rule-strong bg-background/80 backdrop-blur-md' : 'border-transparent bg-transparent'
      )}
    >
      <div className="band flex items-center justify-between gap-3 py-4">
        <Link href="/" className="flex items-center gap-3 text-base font-medium">
          <BrandMark className="size-10" />
          <span className="whitespace-nowrap max-md:sr-only">{site.alternateName}</span>
        </Link>

        <Navbar activeHref={activeHref} hrefPrefix={hrefPrefix} />

        <div className="flex items-center gap-3">
          <a
            href={prefixed('#contact', hrefPrefix)}
            className={cn(buttonVariants({ variant: 'default', size: 'lg' }), 'h-11 px-4 max-sm:px-3')}
          >
            Start a project
          </a>

          <MobileMenu hrefPrefix={hrefPrefix} activeHref={activeHref} />
        </div>
      </div>
    </header>
  );
};

export default Header;
