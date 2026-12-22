export type ProjectKind = 'own' | 'client' | 'oss';

export type ProjectStatus = 'live' | 'beta' | 'in-progress' | 'archived';

export type ProjectLinks = {
  live?: string;
  repo?: string;
  appStore?: string;
  playStore?: string;
};

export type ProjectCaseStudy = {
  problem: string;
  constraints: string;
  decisions: string;
  /** Prose for the case-study page; the measured results live in `highlights`. */
  outcome: string;
};

export type Project = {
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
  links: ProjectLinks;
  /** Notes for the case-study pages; `role`, `tech` and `highlights` complete them. Omitted while a project has no page. */
  caseStudy?: ProjectCaseStudy;
  /** Replaces the "View project" button on a project without a `clickAction`. */
  label?: string;
  img?: string;
  /** Describes what the image shows; required whenever `img` is set. */
  imgAlt?: string;
  clickAction?: { type: 'web'; url: string } | { type: 'app'; androidUrl: string; iosUrl: string } | { type: 'none' };
};
