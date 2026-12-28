import type { TechStack } from '@/types/techStack';

export const techStackHeadline = 'Technologies I use to build reliable, scalable web applications.';

export const techStackList: TechStack[] = [
  {
    name: 'Frontend',
    description: 'Crafting responsive and user-focused interfaces with modern frameworks',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'State Management'],
  },
  {
    name: 'Backend',
    description: 'Building robust APIs and scalable backend services',
    items: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'PostgreSQL'],
  },
  {
    name: 'Tools',
    description: 'Supporting efficient development, collaboration and delivery pipelines',
    items: ['Git', 'Docker', 'CI/CD', 'Jira / Agile', 'Postman'],
  },
];
