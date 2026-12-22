import type { Experience } from '@/types/experience';

export const experienceList: Experience[] = [
  {
    title: 'Full-Stack Engineer',
    company: 'Sopra Steria',
    current: true,
    initDate: 'Apr 2023',
    shortDescription:
      'Develops and maintains enterprise web applications, implements frontend features, integrates with Java/Spring APIs, works in Agile teams and supports production systems.',
    highlights: [
      'Participated in ICT projects for CaixaBank (as a service provider).',
      'Android developer on the first version of inCV, a React Native app published on the App Store and Google Play; customised shared components so they fit the client and work on both platforms.',
      'Maintained and debugged a Java and Spring-based internal application, investigating issues and implementing fixes.',
      'Worked with Spring Framework on a client project, and built REST APIs and SQL through a full-stack training project.',
    ],
  },
  {
    title: 'Junior Tester',
    company: 'Sopra Steria',
    current: false,
    initDate: 'Jan 2023',
    finishDate: 'Apr 2023',
    shortDescription:
      'Executed manual test cases and reviewed documentation for enterprise web applications; identified, reported and validated bugs in collaboration with development teams.',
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
