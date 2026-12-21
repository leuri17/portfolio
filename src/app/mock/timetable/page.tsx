import type { Viewport } from 'next';
import type { ReactNode } from 'react';

import { Chips, Meta, PrimaryLink, QuietLink, SectionLabel, TextLink } from '../components/Bits';
import { Cover } from '../components/Covers';
import { MockBar } from '../components/MockBar';
import { HeaderRow, StatusStrip } from '../components/MockHeader';
import { MockShell } from '../components/MockShell';
import {
  audience,
  booking,
  featuredProject,
  maintenance,
  otherProjects,
  processSteps,
  serviceList,
  site,
  workingLanguages,
  workSummary,
  type MockProject,
} from '../mockData';

export const metadata = { title: 'Mock: Timetable' };
export const viewport: Viewport = { themeColor: '#18130D' };

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="border-b border-(--rule) py-3 last:border-b-0">
    <dt className="m-label">{name}</dt>
    <dd className="m-mono mt-0.5 text-xs leading-relaxed text-foreground">{children}</dd>
  </div>
);

/** A cover above its text on a phone; on a desktop a ledger row: year, work, cover. */
const ProjectRow = ({ project }: { project: MockProject }) => (
  <li className="border-b border-(--rule) py-5 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
    <p className="m-mono hidden text-xs text-muted-foreground lg:col-span-2 lg:row-span-3 lg:block">{project.year}</p>

    <div className="lg:col-span-3 lg:col-start-10 lg:row-span-3">
      <Cover project={project} sizes="(min-width: 1024px) 282px, calc(100vw - 2.5rem)" />
    </div>

    <div className="mt-3 lg:col-span-7 lg:col-start-3 lg:mt-0">
      <Meta project={project} className="text-foreground lg:hidden" />
      <Meta project={project} className="text-foreground max-lg:hidden" year={false} />
      <h3 className="m-display mt-1.5 text-2xl sm:text-3xl">{project.name}</h3>
    </div>

    <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-3 lg:text-base">
      {project.description}
    </p>

    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 lg:col-span-7 lg:col-start-3">
      <Chips tech={project.tech} />
      {project.links.map((link) => (
        <TextLink key={link.href} href={link.href} className="text-sm">
          {link.label}
        </TextLink>
      ))}
    </div>
  </li>
);

export default function TimetablePage() {
  const featured = featuredProject;

  return (
    <MockShell ground="warm">
      <StatusStrip wrapClassName="m-wrap" />
      <HeaderRow wrapClassName="m-wrap" />

      <section
        aria-labelledby="tt-title"
        className="m-wrap border-b border-(--rule-strong) pb-10 pt-8 lg:grid lg:grid-cols-12 lg:gap-6 lg:pb-14 lg:pt-12"
      >
        <div className="lg:col-span-8">
          <h1 id="tt-title">
            <span className="m-display block text-[3.5rem] sm:text-[5rem] lg:text-[6rem]">{site.alternateName}</span>
            <span className="mt-3 block text-xl text-muted-foreground sm:text-2xl">
              {site.jobTitle}, {site.location}
            </span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-pretty text-lg leading-relaxed sm:text-xl">{site.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryLink href="#work">See my work</PrimaryLink>
            <QuietLink href="#services">Start a project</QuietLink>
          </div>
        </div>

        <dl className="mt-8 hidden border-t border-(--rule-strong) lg:col-span-4 lg:mt-0 lg:block lg:border-l lg:border-t-0 lg:pl-6">
          <Fact name="Based in">
            {site.location}, {site.country}
          </Fact>
          <Fact name="Experience">since&nbsp;{site.careerStartYear}</Fact>
          <Fact name="Stack">{site.knowsAbout.join(' · ')}</Fact>
        </dl>
      </section>

      <section id="work" aria-labelledby="tt-work" className="m-wrap scroll-mt-6 py-12 md:py-16">
        <SectionLabel id="tt-work" note={workSummary}>
          Selected work
        </SectionLabel>

        {featured && (
          <article className="grid gap-6 py-8 lg:grid-cols-12 lg:gap-6">
            <Cover
              project={featured}
              tileOnly
              sizes="(min-width: 1024px) 690px, calc(100vw - 2.5rem)"
              className="lg:col-span-7"
            />
            <div className="flex flex-col lg:col-span-5 lg:justify-center">
              <Meta project={featured} className="text-foreground" />
              <h3 className="m-display mt-3 text-[2.5rem] sm:text-[3rem]">{featured.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:text-lg">{featured.description}</p>
              <Chips tech={featured.tech} className="mt-4" />
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {featured.links.map((link) => (
                  <TextLink key={link.href} href={link.href} className="text-base">
                    {link.label}
                  </TextLink>
                ))}
              </div>
            </div>
          </article>
        )}

        <ul className="border-t border-(--rule-strong)">
          {otherProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      </section>

      <section id="services" aria-labelledby="tt-services" className="m-wrap scroll-mt-6 pb-8 pt-4 md:pt-8">
        <div className="grid gap-8 border-t border-(--rule-strong) pt-6 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="tt-services" className="m-label text-foreground">
              Services
            </h2>
            <p className="m-display mt-3 text-[2rem] leading-[1.05] sm:text-[2.5rem]">
              I build websites, small automations and web applications.
            </p>
            <p className="mt-4 max-w-[48ch] text-muted-foreground">{audience}</p>
            {booking.url && (
              <PrimaryLink href={booking.url} className="mt-6">
                {booking.label}
              </PrimaryLink>
            )}
            <dl className="mt-8 grid gap-4 border-t border-(--rule-strong) pt-5 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="m-label">Also available</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  <span className="text-foreground">{maintenance.name}. </span>
                  {maintenance.summary}
                </dd>
              </div>
              <div>
                <dt className="m-label">Languages</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{workingLanguages}</dd>
              </div>
            </dl>
          </div>

          <ul className="lg:col-span-7">
            {serviceList.map((service) => (
              <li key={service.id} className="border-t border-(--rule-strong) py-5 first:border-t-0">
                <h3 className="m-display text-2xl sm:text-[1.75rem]">{service.name}</h3>
                <p className="m-mono mt-1.5 text-xs leading-snug text-pretty text-muted-foreground">{service.scope}</p>
                <p className="mt-2 text-sm text-muted-foreground">{service.summary}</p>
                <p className="mt-2 grid grid-cols-[4.5rem_1fr] gap-x-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="m-label">Best for</span>
                  <span>{service.bestFor}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 border-t border-(--rule-strong) pt-6">
          <h3 className="m-label text-foreground">How a project runs</h3>
          <ol className="m-route relative mt-6 grid gap-8 md:grid-cols-3 md:gap-6">
            {processSteps.map((step, index) => (
              <li key={step.name} className="relative pl-8 md:pt-9 md:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-0 size-[11px] rounded-full border-2 border-(--foreground) bg-(--background) md:top-0"
                />
                <p className="m-mono text-xs text-muted-foreground">{index + 1}</p>
                <h4 className="mt-1 font-medium">{step.name}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
          {booking.url && (
            <QuietLink href={booking.url} className="mt-8">
              {booking.label}
            </QuietLink>
          )}
        </div>
      </section>

      <MockBar page="/mock/timetable" wrapClassName="m-wrap" />
    </MockShell>
  );
}
