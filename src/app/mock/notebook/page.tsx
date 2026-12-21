import type { Viewport } from 'next';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { Chips, Meta, PrimaryLink, QuietLink, TextLink } from '../components/Bits';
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

export const metadata = { title: 'Mock: Notebook' };
export const viewport: Viewport = { themeColor: '#18130D' };

/** Notes in the margin column. On a phone the margin sits above the entry, under its own rule. */
const Margin = ({ className, children }: { className?: string; children: ReactNode }) => (
  <div className={cn('lg:col-span-3', className)}>
    <div className="m-label flex flex-wrap gap-x-4 gap-y-1 border-b border-(--brand-rule) pb-3 lg:block lg:space-y-1.5 lg:border-b-0 lg:pb-0 lg:pr-6">
      {children}
    </div>
  </div>
);

const Links = ({ project }: { project: MockProject }) =>
  project.links.length > 0 ? (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
      {project.links.map((link) => (
        <TextLink key={link.href} href={link.href} className="text-sm">
          {link.label}
        </TextLink>
      ))}
    </div>
  ) : null;

/** An entry in the list: the plate on the left, its notes on the right. */
const Entry = ({ project }: { project: MockProject }) => (
  <li className="grid gap-4 border-t border-(--rule-strong) py-6 md:grid-cols-12 md:gap-6">
    <div className="md:col-span-5">
      <Cover
        project={project}
        sizes="(min-width: 1024px) 350px, (min-width: 768px) 36vw, calc(100vw - 2.5rem)"
        className="rounded-[3px]"
      />
    </div>
    <div className="md:col-span-7 md:pt-1">
      <Meta project={project} className="text-foreground" />
      <h3 className="m-display mt-1.5 text-2xl">{project.name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
      <Chips tech={project.tech} className="mt-3" />
      <Links project={project} />
    </div>
  </li>
);

export default function NotebookPage() {
  const featured = featuredProject;
  const [firstName, ...surname] = site.alternateName.split(' ');

  return (
    <MockShell ground="warm">
      <StatusStrip wrapClassName="m-wrap" />
      <div className="m-ruling">
        <HeaderRow wrapClassName="m-wrap" />

        <div className="m-wrap">
          <section
            aria-labelledby="nb-title"
            className="grid gap-4 border-b border-(--rule-strong) pb-10 pt-8 lg:grid-cols-12 lg:gap-6 lg:pb-14 lg:pt-12"
          >
            <Margin className="order-last lg:order-first">
              <p>Since&nbsp;{site.careerStartYear}</p>
              <p>{site.knowsAbout.slice(0, 3).join(', ')}</p>
              <p>{site.knowsAbout.slice(3).join(', ')}</p>
            </Margin>
            <div className="lg:col-span-9">
              <h1 id="nb-title">
                <span className="m-display block text-[3.75rem] sm:text-[5.5rem] lg:text-[6rem]">
                  {firstName}
                  <br />
                  {surname.join(' ')}
                </span>
                <span className="m-display mt-2 block text-[1.75rem] italic sm:text-[2.25rem]">{site.jobTitle}</span>
              </h1>
              <p className="mt-6 max-w-[55ch] text-pretty text-lg leading-relaxed sm:text-xl">{site.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <PrimaryLink href="#work">See my work</PrimaryLink>
                <QuietLink href="#services">Start a project</QuietLink>
              </div>
            </div>
          </section>

          <section
            id="work"
            aria-labelledby="nb-work"
            className="grid scroll-mt-6 gap-4 border-b border-(--rule-strong) pb-12 pt-6 lg:grid-cols-12 lg:gap-6 lg:pb-16"
          >
            <Margin>
              <h2 id="nb-work" className="text-foreground">
                Selected work
              </h2>
              <p>{workSummary}</p>
            </Margin>

            <div className="lg:col-span-9">
              {featured && (
                <article>
                  <Cover
                    project={featured}
                    tileOnly
                    sizes="(min-width: 1024px) 870px, calc(100vw - 2.5rem)"
                    className="rounded-[3px]"
                  />
                  <div className="mt-4 grid gap-4 md:grid-cols-12 md:gap-6">
                    <div className="md:col-span-7">
                      <Meta project={featured} className="text-foreground" />
                      <h3 className="m-display mt-2 text-[2rem] sm:text-[2.5rem]">{featured.name}</h3>
                      <p className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">{featured.description}</p>
                    </div>
                    <div className="flex flex-col items-start gap-4 md:col-span-5 md:pt-9">
                      <Chips tech={featured.tech} />
                      {featured.links.map((link) => (
                        <TextLink key={link.href} href={link.href}>
                          {link.label}
                        </TextLink>
                      ))}
                    </div>
                  </div>
                </article>
              )}

              <ul className="mt-6">
                {otherProjects.map((project) => (
                  <Entry key={project.slug} project={project} />
                ))}
              </ul>
            </div>
          </section>

          <section
            id="services"
            aria-labelledby="nb-services"
            className="grid scroll-mt-6 gap-4 pt-6 lg:grid-cols-12 lg:gap-6 lg:pt-8"
          >
            <Margin>
              <h2 id="nb-services" className="text-foreground">
                Services
              </h2>
              <p>Fixed price after the intro call.</p>
            </Margin>

            <div className="lg:col-span-9">
              <p className="max-w-[58ch] text-lg leading-relaxed">{audience}</p>
              {booking.url && (
                <PrimaryLink href={booking.url} className="mt-5">
                  {booking.label}
                </PrimaryLink>
              )}

              <ul className="mt-6">
                {serviceList.map((service) => (
                  <li
                    key={service.id}
                    className="grid gap-3 border-t border-(--rule-strong) py-6 md:grid-cols-12 md:gap-6"
                  >
                    <div className="md:col-span-5">
                      <h3 className="m-display text-[1.75rem] sm:text-[2rem]">{service.name}</h3>
                      <p className="m-mono mt-2 text-xs text-pretty text-muted-foreground">{service.scope}</p>
                    </div>
                    <div className="md:col-span-7">
                      <p className="leading-relaxed">{service.summary}</p>
                      <p className="mt-2 border-l border-(--rule-strong) pl-3 text-sm leading-relaxed text-muted-foreground">
                        Best for {service.bestFor}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-(--rule-strong) pt-6">
                <h3 className="m-label text-foreground">How a project runs</h3>
                <ol className="mt-5 grid gap-5">
                  {processSteps.map((step, index) => (
                    <li key={step.name} className="grid grid-cols-[3rem_1fr] gap-4">
                      <span aria-hidden="true" className="m-display text-[2.75rem] italic leading-none">
                        {index + 1}
                      </span>
                      <div>
                        <h4 className="font-medium">{step.name}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="m-label mt-8">Working in {workingLanguages}</p>
              <p className="mt-4 max-w-[70ch] text-sm leading-relaxed text-muted-foreground">
                <span className="text-foreground">Also available: {maintenance.name}. </span>
                {maintenance.summary}
              </p>
            </div>
          </section>
        </div>
      </div>

      <MockBar page="/mock/notebook" wrapClassName="m-wrap" />
    </MockShell>
  );
}
