'use client';

import { AppStoreIcon, ArrowBigRight, PlayStoreIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import Image from 'next/image';
import { useState, type MouseEvent } from 'react';

import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';

import { cn } from '@/lib/utils';
import { Project } from '@/types/project';

type ProjectCardProps = {
  project: Project;
  className?: string;
};

const dialogCopyFor = (action: NonNullable<Project['clickAction']>) => {
  switch (action.type) {
    case 'none':
      return {
        title: 'Project in progress',
        description: 'This project is currently under development and does not have a demo available.',
      };
    case 'app':
      return {
        title: 'Available only on mobile',
        description: 'This project is only available on mobile devices. Please choose your preferred store.',
      };
    default:
      return null;
  }
};

const ProjectCard = ({ project, className }: ProjectCardProps) => {
  const [open, setOpen] = useState(false);
  const action = project.clickAction;
  const dialogCopy = action && dialogCopyFor(action);

  const href = action?.type === 'web' ? action.url : '#';
  const opensInNewTab = action?.type === 'web';

  const handleViewClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (action?.type === 'web') return;
    e.preventDefault();
    setOpen(true);
  };

  return (
    <>
      <Card
        className={cn('h-full group border transition-all hover:border-brand-text', !project.img && 'pt-0', className)}
      >
        {project.img ? (
          <Image
            src={`/projects/${project.img}`}
            width={1875}
            height={951}
            sizes="(min-width: 1024px) 809px, calc(83.33vw - 45px)"
            alt={project.imgAlt ?? ''}
          />
        ) : (
          <div className="aspect-[1875/951] bg-muted" aria-hidden="true" />
        )}

        <CardHeader>
          <div className="flex items-center gap-2">
            {project.tech.map((t) => (
              <Badge key={t} variant="outline" className="font-mono" translate="no">
                <span>{t}</span>
              </Badge>
            ))}
          </div>
          <CardTitle>
            <h3 className="text-xl font-bold transition-colors group-hover:text-brand-text">{project.name}</h3>
          </CardTitle>
          <CardDescription>
            <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
          </CardDescription>
        </CardHeader>

        <CardFooter className={cn('mt-auto flex', action && 'justify-end')}>
          {action ? (
            <a
              href={href}
              target={opensInNewTab ? '_blank' : undefined}
              rel={opensInNewTab ? 'noopener noreferrer' : undefined}
              className={buttonVariants({ variant: 'secondary', size: 'lg' })}
              onClick={handleViewClick}
            >
              <span className="font-bold">View project</span>
              <HugeiconsIcon icon={ArrowBigRight} strokeWidth={2} />
            </a>
          ) : (
            <p className="text-sm text-muted-foreground">{project.label}</p>
          )}
        </CardFooter>
      </Card>

      {action && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="w-sm">
            {dialogCopy && (
              <DialogHeader>
                <DialogTitle>{dialogCopy.title}</DialogTitle>
                <DialogDescription>{dialogCopy.description}</DialogDescription>
              </DialogHeader>
            )}

            {action.type === 'app' && (
              <div className="flex gap-4">
                {(
                  [
                    { url: action.iosUrl, icon: AppStoreIcon, label: 'Apple Store' },
                    { url: action.androidUrl, icon: PlayStoreIcon, label: 'Play Store' },
                  ] as const
                ).map(({ url, icon, label }) => (
                  <HoverCard key={label}>
                    <HoverCardTrigger
                      delay={10}
                      closeDelay={100}
                      render={
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          <HugeiconsIcon
                            icon={icon}
                            size={36}
                            strokeWidth={2}
                            className="transition-all hover:text-brand-text hover:scale-105"
                          />
                        </a>
                      }
                    />
                    <HoverCardContent className="flex w-auto flex-col gap-0.5">
                      <div>{label}</div>
                    </HoverCardContent>
                  </HoverCard>
                ))}
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default ProjectCard;
