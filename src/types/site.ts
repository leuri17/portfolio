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
  availability: string;
  socials: {
    github: string;
    linkedin: string;
  };
};
