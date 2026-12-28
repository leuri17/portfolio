import Image from 'next/image';
import { ViewTransition } from 'react';

import { Badge } from '@/components/ui/badge';

import { projectKindLabels, projectStatusLabels } from '@/data/projects';

import { cn } from '@/lib/utils';
import type { Project } from '@/types/project';

/** A 16:10 cover, always an image: a real screen, or the generated social card. */
export const ProjectCover = ({
  project,
  sizes,
  priority = false,
  shared = false,
}: {
  project: Project;
  sizes: string;
  /** Only for a cover that sits in the first viewport. */
  priority?: boolean;
  /** Name the cover, so the browser morphs it into the cover of the case-study page. */
  shared?: boolean;
}) => {
  const { cover } = project;

  const image = (
    <div className="cover">
      <Image
        src={cover.src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        sizes={sizes}
        quality={90}
        priority={priority}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-150 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );

  /* The same name on the card and on the case study: the browser morphs one into the other. */
  return shared ? (
    <ViewTransition name={`cover-${project.slug}`} default="none" share="morph">
      {image}
    </ViewTransition>
  ) : (
    image
  );
};

/** Kind, then status and year, in mono. The one separator sits inside an unbreakable pair. */
export const ProjectMeta = ({
  project,
  stacked = false,
  className,
}: {
  project: Project;
  /** Two lines every time, so a row of cards keeps one baseline. */
  stacked?: boolean;
  className?: string;
}) => (
  <p
    className={cn(
      'flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[0.8125rem] leading-[1.45] text-muted-foreground',
      stacked && 'flex-col items-start',
      className
    )}
  >
    <span>{projectKindLabels[project.kind]}</span>
    <span className="whitespace-nowrap">
      {projectStatusLabels[project.status]}
      <span aria-hidden="true"> · </span>
      {project.year}
    </span>
  </p>
);

/** The stack chips, in pairs so wrapping never leaves one chip alone on the last line. */
export const ProjectChips = ({
  tech,
  className,
  all = false,
}: {
  tech: string[];
  className?: string;
  /** The whole stack, instead of the four a card shows. */
  all?: boolean;
}) => {
  const chips = all ? tech : tech.slice(0, 4);
  const pairs = Array.from({ length: Math.ceil(chips.length / 2) }, (_, index) =>
    chips.slice(index * 2, index * 2 + 2)
  );

  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {pairs.map((pair) => (
        <li key={pair.join('|')} className="flex gap-1.5" translate="no">
          {pair.map((item) => (
            <Badge key={item} variant="outline" className="font-mono">
              {item}
            </Badge>
          ))}
        </li>
      ))}
    </ul>
  );
};
