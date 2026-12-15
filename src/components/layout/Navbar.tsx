import { GithubIcon, LinkedinIcon } from '@hugeicons/core-free-icons';

import { site } from '@/data/site';

import LinkButton from '../ui/LinkButton';

type navLink = {
  label: string;
  href: string;
  icon?: typeof GithubIcon;
  external?: boolean;
};

export const navLinks: Array<navLink> = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'GitHub', href: site.socials.github, icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: site.socials.linkedin, icon: LinkedinIcon, external: true },
];

const Navbar = () => {
  return (
    <nav className="hidden md:block">
      <ul className="gap-6 flex items-center text-sm font-medium text-muted-foreground lg:gap-10">
        {navLinks.map((link) => (
          <li key={link.href}>
            <LinkButton href={link.href} variant="link" label={link.label} icon={link.icon} />
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
