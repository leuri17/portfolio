import Image from 'next/image';

import { education, languages } from '@/data/about';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

const labelClass = 'font-mono text-[0.8125rem] leading-[1.45]';

/** Who I am: the portrait and three paragraphs, then education and languages. */
const AboutSection = () => {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="frame">
        <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-x-(--cell-gap)">
          <div className="cell">
            <h2 id="about-title" className={cn(labelClass, 'text-foreground')}>
              About
            </h2>
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              width={960}
              height={960}
              sizes="(min-width: 1024px) 30vw, 82vw"
              className="mt-4 w-full border border-rule-strong"
            />
          </div>

          <div className="cell">
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                I am a {site.jobTitle} with experience building and maintaining web applications across frontend and
                backend systems. I have worked with technologies such as React, TypeScript and Java/Spring, contributing
                to <strong className="text-foreground">scalable and maintainable</strong> solutions in enterprise
                environments.
              </p>
              <p>
                I collaborate in Agile teams, working closely with developers, QA engineers and product managers to
                deliver robust software. I focus on writing clean, maintainable code and building systems that are
                reliable, scalable and easy to evolve over time. I care about{' '}
                <strong className="text-foreground">security, performance and reliability</strong> when building
                software at scale. I started as a junior tester, so I test my own work and review code with that lens.
              </p>
              <p>
                I ship end to end: my own desktop app, a client app published on both stores, and this site, open
                source.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="frame">
        <dl className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-(--cell-gap)">
          <div className="cell">
            <dt className="font-medium">Education</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">
              {`${education.title}, ${education.school}, ${education.period}`}
            </dd>
          </div>
          <div className="cell">
            <dt className="font-medium">Languages</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">
              {languages.map((language) => `${language.name} (${language.level.toLowerCase()})`).join(', ')}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default AboutSection;
