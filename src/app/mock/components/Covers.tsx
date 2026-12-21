import Image from 'next/image';

import { cn } from '@/lib/utils';

import type { MockProject } from '../mockData';

/** The #65 social card, reduced to a placeholder: the app tile and the name. Step 6b builds the real one. */
const SocialCard = ({ project, tileOnly }: { project: MockProject; tileOnly: boolean }) => {
  const cover = project.cover.type === 'card' ? project.cover : null;

  if (tileOnly) {
    return (
      <div className="m-card flex h-full w-full items-center justify-center bg-(--card-ground)" data-tone={cover?.tone}>
        <span
          aria-hidden="true"
          className="grid aspect-square h-[36cqw] place-items-center rounded-[4cqw] border border-(--card-accent) bg-(--card-tile) font-sans text-[18cqw] font-bold leading-none tracking-[-0.04em] text-(--card-accent)"
        >
          {cover?.monogram}
        </span>
      </div>
    );
  }

  const longName = project.name.length > 18;

  return (
    <div
      className="m-card flex h-full w-full items-center gap-[max(8px,4.5cqw)] bg-(--card-ground) p-[max(10px,5cqw)] @max-[240px]:justify-center @max-[240px]:p-[3cqw]"
      data-tone={cover?.tone}
    >
      <span
        aria-hidden="true"
        className="grid aspect-square h-[max(44px,34cqw)] shrink-0 place-items-center rounded-[max(6px,3cqw)] border border-(--card-accent) bg-(--card-tile) font-sans text-[max(16px,17cqw)] font-bold leading-none tracking-[-0.04em] text-(--card-accent) @max-[340px]:h-[24cqw] @max-[240px]:h-[42cqw] @max-[240px]:rounded-[max(4px,4.5cqw)] @max-[240px]:text-[20cqw]"
      >
        {cover?.monogram}
      </span>
      <p
        className={cn(
          'line-clamp-2 min-w-0 font-sans font-bold leading-[1.05] tracking-[-0.02em] text-(--card-name) @max-[240px]:hidden',
          longName ? 'text-[max(15px,4.6cqw)]' : 'text-[max(18px,6.4cqw)] @max-[340px]:text-[max(15px,5.6cqw)]'
        )}
      >
        {project.name}
      </p>
    </div>
  );
};

/** A 16:10 cover: the real screenshot when there is one, otherwise the placeholder card. */
export const Cover = ({
  project,
  sizes,
  tileOnly = false,
  className,
}: {
  project: MockProject;
  sizes: string;
  /** For a cover that sits beside its own title and description: the tile alone, hidden from assistive tech. */
  tileOnly?: boolean;
  className?: string;
}) => {
  const { cover } = project;

  return (
    <div className={cn('m-cover relative aspect-[16/10] w-full', className)} aria-hidden={tileOnly || undefined}>
      {cover.type === 'photo' ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes={sizes}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <SocialCard project={project} tileOnly={tileOnly} />
      )}
    </div>
  );
};
