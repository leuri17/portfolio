export type Site = {
  name: string;
  alternateName: string;
  jobTitle: string;
  employer: string;
  url: string;
  email: string;
  location: string;
  country: string;
  languages: string[];
  knowsAbout: string[];
  careerStartYear: number;
  bio: string;
  positioning: string;
  tagline: string;
  availability: { roles: string; freelance: string };
  now: string;
  kvk: { name: string; number: string };
  socials: {
    github: string;
    linkedin: string;
  };
  portrait: { src: string; alt: string };
};
