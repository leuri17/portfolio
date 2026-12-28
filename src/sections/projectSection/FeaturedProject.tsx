import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';

import { caseStudyLinkLabel } from '@/data/projects';
import type { Project } from '@/types/project';

import { ProjectChips, ProjectCover, ProjectMeta } from './ProjectParts';

/** The featured project: one full-width frame, cover on the left, text on the right, the cobalt rule on top. */
const FeaturedProject = ({ project }: { project: Project }) => {
  return (
    <div className="frame border-t-brand-text">
      <article className="group relative grid lg:grid-cols-[minmax(0,7fr)_var(--cell-gap)_minmax(0,5fr)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-brand-text">
        <div className="py-4 lg:py-8">
          <ProjectCover
            project={project}
            shared
            sizes="(min-width: 1280px) 671px, (min-width: 1024px) calc((100vw - 130px) * 7 / 12), (min-width: 768px) calc(100vw - 126px), calc(100vw - 74px)"
          />
        </div>

        {/* The rule between the two columns sits in the middle of the gap. */}
        <span aria-hidden="true" className="hidden w-px justify-self-center bg-rule-strong lg:block" />

        <div className="border-t border-rule-strong py-4 lg:flex lg:flex-col lg:justify-center lg:border-t-0 lg:py-8">
          <ProjectMeta project={project} stacked className="text-foreground" />
          <h3 className="display mt-3 text-[2.5rem] sm:text-[3rem]">
            <Link
              href={`/work/${project.slug}`}
              className="focus-visible:outline-none after:absolute after:inset-0 group-hover:text-brand-text"
            >
              <span translate="no">{project.name}</span>
              <span className="sr-only"> ({caseStudyLinkLabel})</span>
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
          <ProjectChips tech={project.tech} className="mt-4" />
          <p aria-hidden="true" className="mt-6 flex items-center gap-1.5 text-brand-text">
            <span className="underline decoration-brand-rule underline-offset-[0.16em]">{caseStudyLinkLabel}</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              strokeWidth={2}
              className="size-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </p>
        </div>
      </article>
    </div>
  );
};

export default FeaturedProject;
