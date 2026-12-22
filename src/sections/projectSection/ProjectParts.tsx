import Image from 'next/image';

import { Badge } from '@/components/ui/badge';

import { projectKindLabels, projectStatusLabels } from '@/data/projects';

import { cn } from '@/lib/utils';
import type { Project } from '@/types/project';

/** A 16:10 cover: the screenshot when there is one, the placeholder tile otherwise. */
export const ProjectCover = ({ project, sizes }: { project: Project; sizes: string }) => {
  const { cover } = project;

  return (
    <div
      className="cover"
      data-tone={cover.type === 'card' ? cover.tone : undefined}
      aria-hidden={cover.type === 'card' || undefined}
    >
      {cover.type === 'image' ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes={sizes}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <span className="cover-tile">{cover.monogram}</span>
      )}
    </div>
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
export const ProjectChips = ({ tech, className }: { tech: string[]; className?: string }) => {
  const chips = tech.slice(0, 4);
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
