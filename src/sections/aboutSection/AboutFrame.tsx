import { education, languages } from '@/data/about';
import { site } from '@/data/site';
import SocialCard from './SocialCard';

const AboutFrame = () => {
  return (
    <div className="text-center md:text-start max-w-full overflow-hidden">
      <h2 className="text-5xl font-black mb-4">About</h2>
      <div className="text-muted-foreground leading-relaxed text-lg">
        <p className="mb-6">
          I am a {site.jobTitle} with experience building and maintaining web applications across frontend and backend
          systems. I have worked with technologies such as React, TypeScript and Java/Spring, contributing to{' '}
          <span className="text-accent-foreground font-bold">scalable and maintainable</span> solutions in enterprise
          environments.
        </p>
        <p className="mb-12">
          Experience in the banking sector taught me the importance of{' '}
          <span className="text-destructive font-bold">security, performance and reliability</span> when building
          software at scale. I collaborate in Agile teams, working closely with developers, QA engineers and product
          managers to deliver robust software. I focus on writing clean, maintainable code and building systems that are
          reliable, scalable and easy to evolve over time.
        </p>
      </div>
      <dl className="mb-12 grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="mb-2 text-xs font-black uppercase tracking-widest text-muted-foreground">Education</dt>
          <dd className="text-lg leading-relaxed text-muted-foreground">
            {`${education.title}, ${education.school}, ${education.period}`}
          </dd>
        </div>
        <div>
          <dt className="mb-2 text-xs font-black uppercase tracking-widest text-muted-foreground">Languages</dt>
          <dd>
            <ul className="text-lg leading-relaxed text-muted-foreground">
              {languages.map((language) => (
                <li key={language.name}>{`${language.name} (${language.level.toLowerCase()})`}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
      <SocialCard />
    </div>
  );
};

export default AboutFrame;
