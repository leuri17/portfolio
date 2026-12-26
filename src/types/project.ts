export type ProjectKind = 'own' | 'client' | 'oss';

export type ProjectStatus = 'live' | 'beta' | 'in-progress' | 'archived';

/** External URLs; every one of them opens in a new tab. */
export type ProjectLinks = {
  live?: string;
  repo?: string;
  appStore?: string;
  playStore?: string;
};

export type ProjectLinkKey = keyof ProjectLinks;

export type ProjectScreenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectCaseStudy = {
  problem: string;
  constraints: string;
  decisions: string;
  /** Prose for the case-study page; the measured results live in `highlights`. */
  outcome: string;
  /** Screens the page shows under the cover. Omitted while a project has none to show. */
  screenshots?: ProjectScreenshot[];
};

/** A 16:10 cover: a real screen, or the social card generated from the project data. */
export type ProjectCover =
  | { type: 'image'; src: string; alt: string; width: number; height: number }
  | {
      type: 'card';
      /** Two letters, drawn in the tile. */
      monogram: string;
      /** One or two lines; the breaks are the card's line breaks. */
      lede: string[];
      /** Written by `pnpm covers`. */
      src: string;
      /** Empty, because the card repeats the name, lede and stack that sit beside it. */
      alt: string;
      width: number;
      height: number;
    };

type ProjectFields = {
  /** URL segment for the `/work/[slug]` pages of phase 3. */
  slug: string;
  name: string;
  description: string;
  kind: ProjectKind;
  role: string;
  /** Year or period, for example "2026" or "Apr 2025 – Dec 2026". */
  year: string;
  status: ProjectStatus;
  featured?: boolean;
  /** Card chips, four at most. */
  tech: string[];
  /** Two or three verified results. Omitted while there is none. */
  highlights?: string[];
  /** schema.org `operatingSystem` for the case-study JSON-LD, where the data states it. */
  operatingSystem?: string;
  /** Notes for the case-study pages; `role`, `tech` and `highlights` complete them. Omitted while a project has no page. */
  caseStudy?: ProjectCaseStudy;
  cover: ProjectCover;
};

/** `primaryLink` names a key that `links` has to hold: the external link a case-study page leads with. */
export type Project = ProjectFields &
  (
    | { links: ProjectLinks & { live: string }; primaryLink: 'live' }
    | { links: ProjectLinks & { repo: string }; primaryLink: 'repo' }
    | { links: ProjectLinks & { appStore: string }; primaryLink: 'appStore' }
    | { links: ProjectLinks & { playStore: string }; primaryLink: 'playStore' }
  );

/** A project that has a case-study page. */
export type CaseStudyProject = Project & { caseStudy: ProjectCaseStudy };
