import type { Experience } from '@/types/experience';

export const experienceList: Experience[] = [
  {
    title: 'Full-Stack Engineer',
    company: 'Sopra Steria',
    current: true,
    initDate: 'Apr 2023',
    shortDescription:
      'Develops and maintains enterprise web applications, implements frontend features, integrates with Java/Spring APIs, works in Agile teams and supports production systems.',
    highlights: ['Participated in ICT projects for CaixaBank (as a service provider).'],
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
