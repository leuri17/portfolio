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

export type ProjectCaseStudy = {
  problem: string;
  constraints: string;
  decisions: string;
  /** Prose for the case-study page; the measured results live in `highlights`. */
  outcome: string;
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
  /** Notes for the case-study pages; `role`, `tech` and `highlights` complete them. Omitted while a project has no page. */
  caseStudy?: ProjectCaseStudy;
  cover: ProjectCover;
};

/** A card is one link, so `primaryLink` names a key that `links` has to hold. */
export type Project = ProjectFields &
  (
    | { links: ProjectLinks & { live: string }; primaryLink: 'live' }
    | { links: ProjectLinks & { repo: string }; primaryLink: 'repo' }
    | { links: ProjectLinks & { appStore: string }; primaryLink: 'appStore' }
    | { links: ProjectLinks & { playStore: string }; primaryLink: 'playStore' }
  );
