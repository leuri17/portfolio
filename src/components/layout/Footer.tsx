import { DownloadIcon, GithubIcon, LinkedinIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { site } from '@/data/site';

const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' } as const;

const Footer = () => {
  return (
    <footer className="border-t border-rule-strong">
      <div className="band flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {site.name}
          </p>
          <p className="text-xs text-muted-foreground">Built with React &amp; TypeScript</p>
          <p className="text-xs text-muted-foreground">
            Based in {site.location} · {site.availability.roles} · {site.availability.freelance}
          </p>
          <p className="text-xs text-muted-foreground">
            {site.kvk.name}, KvK {site.kvk.number}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={site.socials.github}
            {...externalLinkProps}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
            <HugeiconsIcon icon={GithubIcon} className="size-4" strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={site.socials.linkedin}
            {...externalLinkProps}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            LinkedIn
            <HugeiconsIcon icon={LinkedinIcon} className="size-4" strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href="/cv.pdf"
            download="Leuri Alonso - Resume.pdf"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Resume
            <HugeiconsIcon icon={DownloadIcon} className="size-4" strokeWidth={2} aria-hidden="true" />
          </a>
          <a href="#top" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
