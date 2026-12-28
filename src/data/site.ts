import type { Site } from '@/types/site';

const name = 'Leuri Alonso';
const jobTitle = 'Full-Stack Engineer';
const location = 'Rotterdam';
const careerStartYear = 2022;

export const site: Site = {
  name: 'Leuri Alonso Saturria',
  alternateName: name,
  jobTitle,
  employer: 'Sopra Steria',
  url: 'https://leurialonso.dev',
  email: 'leuri77@gmail.com',
  location,
  country: 'NL',
  languages: ['es', 'en'],
  knowsAbout: ['React', 'Next.js', 'TypeScript', 'Java', 'Spring Boot'],
  careerStartYear,
  bio: `${name} is a ${jobTitle.toLowerCase()} based in ${location}, Netherlands, with experience since ${careerStartYear} in React, TypeScript and Java/Spring Boot.`,
  positioning: `${name} is a ${jobTitle.toLowerCase()} in ${location} who builds React/Next.js products and Java/Spring backends, available for hire and for freelance projects.`,
  tagline: 'I build fast, reliable web products, from React front ends to Java/Spring APIs.',
  availability: { roles: 'Open to roles', freelance: 'Taking freelance projects' },
  now: 'building JobHunter',
  kvk: { name: 'Leuri Alonso', number: '42208428' },
  socials: {
    github: 'https://github.com/leuri17',
    linkedin: 'https://linkedin.com/in/leuri17',
  },
  portrait: {
    src: '/portrait.webp',
    alt: 'Head-and-shoulders portrait of Leuri Alonso against a light grey background.',
  },
};

export const availabilityLine = `${site.availability.roles} · ${site.availability.freelance}`;
