'use client';

import { DownloadIcon, GithubIcon, LinkedinIcon } from '@hugeicons/core-free-icons';
import { site } from '@/data/site';
import LinkButton from '../ui/LinkButton';
import ListDot from '../ui/ListDot';

const Footer = () => {
  return (
    <footer className="flex flex-col gap-8 justify-around items-center border-t py-16 sm:flex-row sm:gap-0">
      <div className="flex flex-col gap-2 items-center sm:items-baseline">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <p className="text-muted-foreground text-xs">Built with React &amp; TypeScript</p>
        <div className="text-muted-foreground text-xs flex flex-wrap justify-center items-center gap-x-4 gap-y-1 sm:justify-start md:gap-x-2">
          <p className="whitespace-nowrap">Based in {site.location}</p>
          <ListDot className="hidden md:inline-block" />
          <p className="whitespace-nowrap">{site.availability.roles}</p>
          <ListDot className="hidden md:inline-block" />
          <p className="whitespace-nowrap">{site.availability.freelance}</p>
        </div>
        <p className="text-muted-foreground text-xs">
          {site.kvk.name}, KvK {site.kvk.number}
        </p>
      </div>
      <div className="flex gap-6">
        <LinkButton href={site.socials.github} variant="link" label="GitHub" icon={GithubIcon} />
        <LinkButton href={site.socials.linkedin} variant="link" label="LinkedIn" icon={LinkedinIcon} />
        <LinkButton
          href="/cv.pdf"
          download="Leuri Alonso - Resume.pdf"
          variant="link"
          label="Resume"
          icon={DownloadIcon}
        />
      </div>
    </footer>
  );
};

export default Footer;
