import { experienceList } from '@/data/experience';
import { cn } from '@/lib/utils';
import type { Experience } from '@/types/experience';

const labelClass = 'font-mono text-[0.8125rem] leading-[1.45]';

const period = (experience: Experience) =>
  `${experience.initDate} – ${experience.current ? 'Present' : experience.finishDate}`;

/** Where I have worked, newest first: one dot per role on a ruled rail, the current role in cobalt. */
const ExperienceSection = () => {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="frame">
        <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-x-(--cell-gap)">
          <div className="cell">
            <h2 id="experience-title" className={cn(labelClass, 'text-foreground')}>
              Experience
            </h2>
            <p className="mt-4">
              <a
                href="/cv.pdf"
                download="Leuri Alonso - Resume.pdf"
                className="text-brand-text underline underline-offset-4 hover:decoration-2"
              >
                Download CV
              </a>
            </p>
          </div>

          <div className="cell">
            <ol>
              {experienceList.map((experience, index) => (
                <li key={experience.title} className="relative pb-10 pl-6 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute left-0 top-1.5 size-2 rounded-full',
                      experience.current ? 'bg-brand-text' : 'border border-rule-strong bg-background'
                    )}
                  />
                  {index < experienceList.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-1 top-[0.875rem] -bottom-2.5 w-px bg-rule-strong"
                    />
                  )}
                  <p className={cn(labelClass, 'text-muted-foreground')}>{period(experience)}</p>
                  <h3 className="display mt-1 text-[1.5rem] sm:text-[1.75rem]">{experience.title}</h3>
                  <p className="mt-1 text-muted-foreground">{experience.company}</p>
                  {experience.highlights ? (
                    <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 leading-relaxed text-muted-foreground">{experience.shortDescription}</p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
