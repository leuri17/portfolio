import { projectKindLabels, projectList } from '@/data/projects';
import { audience, booking, maintenance, processSteps, serviceList, workingLanguages } from '@/data/services';
import { site } from '@/data/site';
import type { ProjectLinks, ProjectStatus } from '@/types/project';

export type MockLink = { label: string; href: string };

export type MockCover =
  | { type: 'photo'; src: string; alt: string; width: number; height: number }
  | { type: 'card'; monogram: string; tone: 'brand' | 'neutral' };

export type MockProject = {
  slug: string;
  name: string;
  description: string;
  kindLabel: string;
  year: string;
  statusLabel: string;
  featured: boolean;
  tech: string[];
  links: MockLink[];
  cover: MockCover;
};

const statusLabels: Record<ProjectStatus, string> = {
  live: 'Live',
  beta: 'Beta',
  'in-progress': 'In progress',
  archived: 'Archived',
};

const linkLabels: Record<keyof ProjectLinks, string> = {
  live: 'Visit site',
  repo: 'View on GitHub',
  appStore: 'App Store',
  playStore: 'Google Play',
};

/** The entry in projects.ts that still carries the bank's name. */
const BANKING_SLUG = 'caixabanknow';

/** #61: no bank name, logo, colours or screens until CaixaBank Tech's written consent exists. */
const bankingWording = {
  name: 'Enterprise banking web application',
  description:
    'Sopra Steria, consultant for a major Spanish bank. Frontend features and maintenance for an enterprise banking web application used in several countries. Stack: Java, JSP, JavaScript.',
};

/** The #65 social card stands in for a cover until the real 16:10 screenshots exist. */
const cardCovers: Record<string, Extract<MockCover, { type: 'card' }>> = {
  jobhunter: { type: 'card', monogram: 'JH', tone: 'brand' },
  [BANKING_SLUG]: { type: 'card', monogram: 'EB', tone: 'neutral' },
  portfolio: { type: 'card', monogram: 'LA', tone: 'brand' },
};

export const mockProjects: MockProject[] = projectList.map((project) => {
  const isBanking = project.slug === BANKING_SLUG;

  return {
    slug: isBanking ? 'enterprise-banking' : project.slug,
    name: isBanking ? bankingWording.name : project.name,
    description: isBanking ? bankingWording.description : project.description,
    kindLabel: projectKindLabels[project.kind],
    year: project.year,
    statusLabel: statusLabels[project.status],
    featured: Boolean(project.featured),
    tech: project.tech.slice(0, 4),
    links: (Object.keys(linkLabels) as (keyof ProjectLinks)[]).flatMap((key) => {
      const href = project.links[key];
      return href ? [{ label: linkLabels[key], href }] : [];
    }),
    cover:
      project.img && project.imgAlt
        ? {
            type: 'photo',
            src: `/projects/${project.img}`,
            alt: project.imgAlt,
            width: 1875,
            height: 951,
          }
        : (cardCovers[project.slug] ?? {
            type: 'card',
            monogram: project.name.slice(0, 2).toUpperCase(),
            tone: 'neutral',
          }),
  };
});

const years = mockProjects.flatMap((project) => project.year.match(/\d{4}/g) ?? []).map(Number);

/** "4 projects, 2023–2026", read from the data. The joins keep it on one line. */
export const workSummary = `${mockProjects.length}\u00a0projects, ${Math.min(...years)}–\u2060${Math.max(...years)}`;

export const featuredProject = mockProjects.find((project) => project.featured);

export const otherProjects = mockProjects.filter((project) => !project.featured);

export { audience, booking, maintenance, processSteps, serviceList, site, workingLanguages };
