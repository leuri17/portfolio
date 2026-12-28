import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';

import { caseStudyLinkLabel } from '@/data/projects';
import type { Project } from '@/types/project';

import { ProjectChips, ProjectCover, ProjectMeta } from './ProjectParts';

/** A grid card: the cover beside the label and title on a phone, above them from `lg` up. */
const ProjectCard = ({ project, shared = false }: { project: Project; shared?: boolean }) => {
  return (
    <li className="cell group transition-transform duration-150 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-brand-text">
      <div className="grid grid-cols-[2fr_3fr] items-start gap-x-3 lg:block">
        <ProjectCover
          project={project}
          shared={shared}
          sizes="(min-width: 1280px) 575px, (min-width: 1024px) calc((100vw - 130px) / 2), (min-width: 768px) calc((100vw - 138px) * 0.4), calc((100vw - 86px) * 0.4)"
        />
        <div className="lg:mt-3">
          <ProjectMeta project={project} stacked />
          <h3 className="display mt-1.5 text-xl lg:text-2xl">
            <Link
              href={`/work/${project.slug}`}
              className="focus-visible:outline-none after:absolute after:inset-0 group-hover:text-brand-text"
            >
              <span translate="no">{project.name}</span>
              <span className="sr-only"> ({caseStudyLinkLabel})</span>
            </Link>
          </h3>
        </div>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:mt-1.5">{project.description}</p>
      <ProjectChips tech={project.tech} className="mt-3" />
      <p aria-hidden="true" className="mt-3 flex items-center gap-1.5 text-sm group-hover:text-brand-text">
        <span className="underline decoration-rule-strong underline-offset-[0.16em] group-hover:decoration-brand-rule">
          {caseStudyLinkLabel}
        </span>
        <HugeiconsIcon
          icon={ArrowRight02Icon}
          strokeWidth={2}
          className="size-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        />
      </p>
    </li>
  );
};

export default ProjectCard;
