import type { Experience } from '@/types/experience';

export const experienceList: Experience[] = [
  {
    title: 'Full-Stack Engineer',
    company: 'Sopra Steria',
    current: true,
    initDate: 'Apr 2023',
    shortDescription:
      'Develop and maintain enterprise web applications. Implement frontend features and integrate with backend services (Java/Spring APIs). Work in Agile teams and support production systems.',
    highlights: [
      'Built frontend features for CaixaBank Now International, a corporate banking platform serving clients in the UK, Poland, Germany, France, Italy and Morocco.',
      'Implemented Verification of Payee, integrating backend services for payee identity validation.',
      'Diagnosed and fixed a performance bottleneck on the contacts list page, cutting load time from 2–3 minutes to under one second.',
      'Managed deployments and production support, shipping a release about once a week and resolving user-reported incidents.',
    ],
  },
  {
    title: 'Junior Tester',
    company: 'Sopra Steria',
    current: false,
    initDate: 'Jan 2023',
    finishDate: 'Apr 2023',
    shortDescription:
      'Performed manual testing of enterprise applications. Identified and validated bugs in collaboration with development teams.',
  },
  {
    title: 'Full-Stack Developer (Paid Training Program)',
    company: 'Solera',
    current: false,
    initDate: 'Sep 2022',
    finishDate: 'Nov 2022',
    shortDescription:
      'Collaborated in a team to design and build a flight comparison web application with React, Redux, Java and Spring Boot.',
  },
];
