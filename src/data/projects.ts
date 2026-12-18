import type { Project, ProjectKind, ProjectLinks } from '@/types/project';

export const projectKindLabels: Record<ProjectKind, string> = {
  own: 'Own product',
  client: 'Client work (Sopra Steria)',
  oss: 'Open source',
};

type ProjectEntry = Omit<Project, 'clickAction'>;

const projectEntries: ProjectEntry[] = [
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
    caseStudy: {
      problem:
        'LinkedIn returns far more listings than one person can read, and judging each one against a CV by hand is slow. JobHunter collects the public search results for the queries you choose, keeps them in a local database and ranks the survivors against your profile.',
      constraints:
        'Everything stays on the machine: listings, profile and scores go into a local SQLite database, and the only outbound calls are the public LinkedIn search pages and the AI provider you authorise. The scraper depends on LinkedIn markup, so the tests run against saved HTML fixtures and the selectors need maintenance when the page changes.',
      decisions:
        'A BrowserSession interface separates the production Playwright scraper from the test double. The core library holds the domain logic, a Fastify sidecar exposes it over HTTP and the Tauri shell owns the window and the sidecar process. The AI key lives in the OS keychain, with an environment variable as the fallback for CI and headless runs.',
      outcome:
        'No release has been published yet. TODO(leuri): add a real result (installers, users, downloads) when there is one.',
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
    tech: ['React Native'],
    links: {
      appStore: 'https://apps.apple.com/bo/app/incv/id6449279005?l=en-GB',
      playStore: 'https://play.google.com/store/apps/details?id=com.soprasteria.incv&hl=es_US',
    },
    img: 'incv.png',
    caseStudy: {
      problem:
        'The work covered the first version of inCV: a guided, accessible flow for building a professional CV on a phone.',
      constraints:
        'The assignment lasted a few months in 2023, and the interface had to run on both Android and iPhone from a single React Native codebase.',
      decisions:
        'Shared components were customised instead of used as they came: the date pickers were adapted so the client got an option that fits, and so they behave on both platforms.',
      outcome:
        'The app is published on the App Store and Google Play. TODO(leuri): add downloads or another real number if you can share it.',
    },
  },
  {
    slug: 'caixabanknow',
    name: 'CaixaBankNow',
    description:
      'Enterprise online-banking platform used in six countries. Frontend features, maintenance and multi-region support, and early contributions to the migration to React and Java/Spring Boot.',
    kind: 'client',
    role: 'Full-Stack Engineer',
    year: 'Apr 2025 – Dec 2026',
    status: 'live',
    tech: ['Java', 'Spring Boot', 'React', 'JSP', 'JavaScript'],
    highlights: [
      'Cut the load time of the contacts list page from 2–3 minutes to under one second.',
      'Implemented Verification of Payee, integrating backend services for payee identity validation.',
      'Shipped a release about once a week, with deployments and production support.',
    ],
    links: {},
    label: 'Client work, Sopra Steria',
    caseStudy: {
      problem:
        'CaixaBank Now International is a corporate banking platform serving clients in the UK, Poland, Germany, France, Italy and Morocco. The work was frontend features and maintenance on a Java and JSP codebase, then the first steps of the migration to React and Java/Spring Boot.',
      constraints:
        'It is a live banking product in six countries, with a release about once a week and production support. Nothing internal can be shown publicly, so this entry is a mention: no screenshot and no link.',
      decisions:
        'Verification of Payee was built by integrating the backend services for payee identity validation into the frontend. A performance bottleneck on the contacts list page was diagnosed and fixed.',
      outcome:
        'TODO(leuri): add any further outcome you are allowed to publish, for example how many clients or countries the feature reached.',
    },
  },
  {
    slug: 'portfolio',
    name: 'leurialonso.dev',
    description:
      'This site: a statically exported Next.js app with typed content files, Tailwind and shadcn/ui, built in the open and deployed on Vercel.',
    kind: 'oss',
    role: 'Sole developer',
    year: '2026',
    status: 'live',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    links: { live: 'https://leurialonso.dev', repo: 'https://github.com/leuri17/portfolio' },
    caseStudy: {
      problem:
        'The site read as a job-hunting page: one own project, a carousel that hid two of three projects and almost no SEO metadata. The revamp repositions it as the portfolio of a full-stack engineer who can be hired or contracted.',
      constraints:
        'It ships as a static export with unoptimised images, so there are no API routes, Server Actions or request-time APIs, and a form has to post to a third-party service. Content lives in typed data files so the page, the metadata, the structured data and llms.txt cannot disagree.',
      decisions:
        'One identity in src/data/site.ts feeds the title, the meta description, the JSON-LD and llms.txt: the job title, the availability line and the start year come from there, so "since 2022" cannot go stale. Content changes go in src/data/, not in JSX.',
      outcome:
        'The site is live at leurialonso.dev and the repository is public. TODO(leuri): add the Lighthouse scores if you want them here.',
    },
  },
];

/** The carousel's single button. Phase 3 drops `clickAction` and renders `links` itself. */
const clickActionFor = (links: ProjectLinks): Project['clickAction'] => {
  if (links.live) return { type: 'web', url: links.live };
  if (links.repo) return { type: 'web', url: links.repo };
  if (links.appStore && links.playStore) return { type: 'app', iosUrl: links.appStore, androidUrl: links.playStore };
  return undefined;
};

export const projectList: Project[] = projectEntries.map((project) => ({
  ...project,
  clickAction: clickActionFor(project.links),
}));
