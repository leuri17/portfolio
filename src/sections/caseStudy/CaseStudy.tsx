import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { caseStudyList, projectLinks } from '@/data/projects';
import { availabilityLine } from '@/data/site';
import { cn } from '@/lib/utils';
import ProjectCard from '@/sections/projectSection/ProjectCard';
import { ProjectChips, ProjectCover, ProjectMeta } from '@/sections/projectSection/ProjectParts';
import type { CaseStudyProject } from '@/types/project';

const labelClass = 'font-mono text-[0.8125rem] leading-[1.45]';

/** One row of the page: the label on the left, the content on the right, a rule in the middle of the gap. */
const Section = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="frame">
    <div className="cell grid gap-y-2 lg:grid-cols-[minmax(0,4fr)_var(--cell-gap)_minmax(0,8fr)]">
      <h2 className={cn(labelClass, 'text-foreground')}>{label}</h2>
      <span aria-hidden="true" className="hidden w-px justify-self-center bg-rule-strong lg:block" />
      <div className="max-w-[70ch] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  </div>
);

/** The page of one project: the frame of facts, then the sections of the case study, then the way on. */
const CaseStudy = ({ project }: { project: CaseStudyProject }) => {
  const { caseStudy } = project;
  const links = projectLinks(project);
  const moreWork = caseStudyList.filter((entry) => entry.slug !== project.slug);

  return (
    <article aria-labelledby="case-study-title">
      <div className="frame">
        <div className="cell flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
          <Link
            href="/#projects"
            className={cn(
              labelClass,
              'inline-flex min-h-6 items-center text-brand-text underline decoration-brand-rule underline-offset-[0.16em] hover:decoration-brand-text'
            )}
          >
            All work
          </Link>
          <ProjectMeta project={project} />
        </div>
      </div>

      <div className="frame">
        <div className="cell py-6 lg:py-10">
          <h1 id="case-study-title" className="display text-[2.5rem] sm:text-[3rem] lg:text-[4rem]">
            <span translate="no">{project.name}</span>
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{project.description}</p>
        </div>
      </div>

      <div className="frame">
        <div className="cell">
          <ProjectCover
            project={project}
            priority
            shared
            sizes="(min-width: 1280px) 1184px, (min-width: 1024px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 124px), calc(100vw - 72px)"
          />
        </div>
      </div>

      <Section label="Problem">{caseStudy.problem}</Section>
      <Section label="Role">{project.role}</Section>
      <Section label="Constraints">{caseStudy.constraints}</Section>
      <Section label="Key decisions">{caseStudy.decisions}</Section>
      <Section label="Outcome">{caseStudy.outcome}</Section>
      <Section label="Stack">
        <ProjectChips tech={project.tech} all />
      </Section>
      <Section label="Links">
        <ul className="flex flex-wrap gap-3">
          {links.map(({ key, href, label, primary }) => (
            <li key={key}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: primary ? 'default' : 'outline', size: 'lg' }), 'h-11 px-4')}
              >
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
      {caseStudy.screenshots ? (
        <div className="frame">
          <div className="cell py-3">
            <h2 className={cn(labelClass, 'text-foreground')}>Screenshots</h2>
          </div>
          <ul className="grid grid-cols-2 gap-4 pb-4 lg:grid-cols-4 lg:gap-8 lg:pb-8">
            {caseStudy.screenshots.map((screenshot) => (
              <li key={screenshot.src} className="border border-rule-strong bg-plate">
                <Image
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.width}
                  height={screenshot.height}
                  sizes="(min-width: 1280px) 272px, (min-width: 1024px) calc((100vw - 192px) / 4), (min-width: 768px) calc((100vw - 140px) / 2), calc((100vw - 88px) / 2)"
                  quality={90}
                  className="h-auto w-full"
                />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="frame">
        <div className="cell py-3">
          <h2 className={cn(labelClass, 'text-foreground')}>More work</h2>
        </div>
      </div>
      <div className="frame">
        <ul className="grid lg:grid-cols-2 lg:gap-x-(--cell-gap)">
          {moreWork.map((entry) => (
            <ProjectCard key={entry.slug} project={entry} />
          ))}
        </ul>
      </div>

      <div className="frame">
        <div className="cell flex flex-wrap items-center justify-between gap-4 py-6 lg:py-10">
          <p className={cn(labelClass, 'text-muted-foreground')}>{availabilityLine}</p>
          <Link href="/#contact" className={cn(buttonVariants({ variant: 'default', size: 'lg' }), 'h-11 px-4')}>
            Start a project
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CaseStudy;
