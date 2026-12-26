import type { CaseStudyProject, Project, ProjectKind, ProjectLinkKey, ProjectStatus } from '@/types/project';

export const projectKindLabels: Record<ProjectKind, string> = {
  own: 'Own product',
  client: 'Client work (Sopra Steria)',
  oss: 'Open source',
};

export const projectStatusLabels: Record<ProjectStatus, string> = {
  live: 'Live',
  beta: 'Beta',
  'in-progress': 'In progress',
  archived: 'Archived',
};

export const projectLinkLabels: Record<ProjectLinkKey, string> = {
  live: 'Visit site',
  repo: 'View on GitHub',
  appStore: 'App Store',
  playStore: 'Google Play',
};

/** The one link a card points at, with the label that names its destination. */
export const primaryLinkFor = (project: Project) => ({
  href: project.links[project.primaryLink],
  label: projectLinkLabels[project.primaryLink],
});

/** The one link a card points at: the project's case-study page. */
export const caseStudyLinkLabel = 'Read the case study';

/** Every link a project holds, the primary one first. */
export const projectLinks = (project: Project) =>
  (Object.keys(projectLinkLabels) as ProjectLinkKey[])
    .flatMap((key) => {
      const href = project.links[key];
      return href ? [{ key, href, label: projectLinkLabels[key], primary: key === project.primaryLink }] : [];
    })
    .sort((a, b) => Number(b.primary) - Number(a.primary));

export const projectList: Project[] = [
  {
    slug: 'jobhunter',
    name: 'JobHunter',
    description:
      'Local-first desktop app that scrapes public LinkedIn job search results, stores them on your machine and ranks them against your profile with deterministic filters and AI scoring.',
    kind: 'own',
    role: 'Sole developer',
    year: '2026',
    status: 'in-progress',
    featured: true,
    tech: ['Tauri 2', 'React', 'TypeScript', 'Fastify'],
    links: { repo: 'https://github.com/leuri17/jobhunter' },
    primaryLink: 'repo',
    cover: {
      type: 'card',
      monogram: 'JH',
      lede: ['Local-first desktop app that ranks', 'job listings against your profile.'],
      src: '/projects/jobhunter-cover.webp',
      alt: '',
      width: 1600,
      height: 1000,
    },
    caseStudy: {
      problem:
        'LinkedIn returns far more listings than one person can read, and judging each one against a CV by hand is slow. JobHunter collects the public search results for the queries you choose, keeps them in a local database and ranks the survivors against your profile.',
      constraints:
        'Everything stays on the machine: listings, profile and scores go into a local SQLite database, and the only outbound calls are the public LinkedIn search pages and the AI provider you authorise. The scraper depends on LinkedIn markup, so the tests run against saved HTML fixtures and the selectors need maintenance when the page changes.',
      decisions:
        'A BrowserSession interface separates the production Playwright scraper from the test double. The core library holds the domain logic, a Fastify sidecar exposes it over HTTP and the Tauri shell owns the window and the sidecar process. The AI key lives in the OS keychain, with an environment variable as the fallback for CI and headless runs.',
      outcome: 'No release has been published yet.',
    },
  },
  {
    slug: 'incv',
    name: 'inCV',
    description:
      'Mobile application that helps users create professional CVs through a guided and accessible experience.',
    kind: 'client',
    role: 'Android developer',
    year: '2023',
    status: 'live',
    operatingSystem: 'Android, iOS',
    tech: ['React Native'],
    links: {
      appStore: 'https://apps.apple.com/bo/app/incv/id6449279005?l=en-GB',
      playStore: 'https://play.google.com/store/apps/details?id=com.soprasteria.incv&hl=es_US',
    },
    primaryLink: 'appStore',
    cover: {
      type: 'image',
      src: '/projects/incv-cover.webp',
      alt: 'The inCV app on a phone: the screen that previews a finished CV, with the personal details and work experience sections, in Spanish.',
      width: 1600,
      height: 1000,
    },
    caseStudy: {
      problem:
        'The work covered the first version of inCV: a guided, accessible flow for building a professional CV on a phone.',
      constraints:
        'The assignment lasted a few months in 2023, and the interface had to run on both Android and iPhone from a single React Native codebase.',
      decisions:
        'Shared components were customised instead of used as they came: the date pickers were adapted so the client got an option that fits, and so they behave on both platforms.',
      outcome: 'The app is published on the App Store and Google Play.',
      screenshots: [
        {
          src: '/projects/incv-intro.webp',
          alt: 'The inCV welcome screen: the logo, an illustration of a person holding a phone, the line “Crea tu currículum paso a paso”, four progress dots and the “Continuar” and “Saltar introducción” buttons.',
          width: 460,
          height: 951,
        },
        {
          src: '/projects/incv-sections.webp',
          alt: 'The inCV “Rellena tu currículum” screen: a greeting, then a card per CV section (personal details, work experience, studies, languages) with its status, and a “Ver mi CV” button.',
          width: 460,
          height: 951,
        },
        {
          src: '/projects/incv-preview.webp',
          alt: 'The inCV “Visualiza tu currículum” screen: a preview of the finished CV with the personal details and work experience sections, and the “Volver” and “Validar” buttons.',
          width: 460,
          height: 951,
        },
        {
          src: '/projects/incv-personal-details.webp',
          alt: 'The inCV “Datos personales” form: the fields for name, date of birth, country, province, city and disability certificate, with a “Guardar” button.',
          width: 460,
          height: 951,
        },
      ],
    },
  },
  {
    slug: 'portfolio',
    name: 'leurialonso.dev',
    description:
      'This site: a statically prerendered Next.js app with typed content files, Tailwind and shadcn/ui, built in the open and deployed on Vercel.',
    kind: 'oss',
    role: 'Sole developer',
    year: '2026',
    status: 'live',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    links: { live: 'https://leurialonso.dev', repo: 'https://github.com/leuri17/portfolio' },
    primaryLink: 'repo',
    cover: {
      type: 'image',
      src: '/projects/portfolio-cover.webp',
      alt: 'The top of leurialonso.dev: the status line, the header and the hero frame with the name and the role.',
      width: 1600,
      height: 1000,
    },
    caseStudy: {
      problem:
        'The site read as a job-hunting page: one own project, a carousel that hid two of three projects and almost no SEO metadata. The revamp repositions it as the portfolio of a full-stack engineer who can be hired or contracted.',
      constraints:
        'Pages are statically prerendered and Vercel optimises the images. The site has no API routes or Server Actions yet, and no form. Content lives in typed data files so the page, the metadata, the structured data and llms.txt cannot disagree.',
      decisions:
        'One identity in src/data/site.ts feeds the title, the meta description, the JSON-LD and llms.txt: the job title, the availability line and the start year come from there, so "since 2022" cannot go stale. Content changes go in src/data/, not in JSX.',
      outcome: 'The site is live at leurialonso.dev and the repository is public.',
    },
  },
];

/** The projects that have a case-study page. */
export const caseStudyList = projectList.filter(
  (project): project is CaseStudyProject => project.caseStudy !== undefined
);

const years = projectList.flatMap((project) => project.year.match(/\d{4}/g) ?? []).map(Number);

/** "3 projects, 2023–2026", read from the data. The joins keep it on one line. */
export const projectSummary = `${projectList.length}\u00a0projects, ${Math.min(...years)}–\u2060${Math.max(...years)}`;
