import { site } from '@/data/site';
import { cn } from '@/lib/utils';

type NavLink = {
  label: string;
  href: string;
  download?: string;
};

export const navLinks: NavLink[] = [
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'CV', href: '/cv.pdf', download: 'Leuri Alonso - Resume.pdf' },
];

export const socialLinks: NavLink[] = [
  { label: 'GitHub', href: site.socials.github },
  { label: 'LinkedIn', href: site.socials.linkedin },
];

/** An in-page anchor only resolves on the home page, so every other route prefixes it with the root path. */
export const prefixed = (href: string, prefix: string) => (href.startsWith('#') ? `${prefix}${href}` : href);

const Navbar = ({ activeHref, hrefPrefix = '' }: { activeHref?: string; hrefPrefix?: string }) => {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-7 text-sm md:flex">
      {navLinks.map((link) => {
        const active = activeHref === link.href;

        return (
          <a
            key={link.href}
            href={prefixed(link.href, hrefPrefix)}
            download={link.download}
            aria-current={active ? 'location' : undefined}
            className={cn(
              'whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground',
              active && 'text-foreground underline decoration-brand-text decoration-2 underline-offset-8'
            )}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
};

export default Navbar;
