import type { Viewport } from 'next';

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
} from '../mockData';

export const metadata = { title: 'Mock: Contact sheet' };
export const viewport: Viewport = { themeColor: '#0E0F11' };

const Rule = () => <span aria-hidden="true" />;
/** On a phone the strip, the header and the cells share one left edge. */
const band = 'mx-[var(--edge)] px-[0.875rem] lg:px-0';

export default function ContactSheetPage() {
  const featured = featuredProject;

  return (
    <MockShell ground="neutral">
      <div className="m-sheet">
        <StatusStrip wrapClassName={band} />
        <HeaderRow wrapClassName={band} markOnlyOnPhone />

        <section className="m-frame" aria-labelledby="cs-title">
          <Rule />
          <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-(--cell-gap)">
            <div className="m-cell">
              <h1 id="cs-title">
                <span className="m-display block text-[3.5rem] sm:text-[5rem] lg:text-[6rem]">
                  Leuri
                  <br />
                  Alonso
                </span>
                <span className="mt-3 block text-xl text-muted-foreground sm:text-2xl">{site.jobTitle}</span>
              </h1>
              <p className="m-label mt-5">
                {site.location}, {site.country} · since&nbsp;{site.careerStartYear}
              </p>
            </div>
            <div className="m-cell">
              <p className="text-pretty text-lg leading-relaxed sm:text-xl">{site.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <PrimaryLink href="#work">See my work</PrimaryLink>
                <QuietLink href="#services">Start a project</QuietLink>
              </div>
              <p className="m-mono mt-8 hidden text-xs leading-relaxed text-muted-foreground lg:block">
                {site.knowsAbout.join(' · ')}
              </p>
            </div>
          </div>
          <Rule />
        </section>

        <section id="work" aria-labelledby="cs-work" className="scroll-mt-6">
          <div className="m-frame">
            <Rule />
            <div className="m-cell flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
              <h2 id="cs-work" className="m-label text-foreground">
                Selected work
              </h2>
              <p className="m-label">{workSummary}</p>
            </div>
            <Rule />
          </div>

          {featured && (
            <div className="m-frame" data-active>
              <Rule />
              <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-(--cell-gap)">
                <div className="m-cell">
                  <Cover
                    project={featured}
                    tileOnly
                    sizes="(min-width: 1280px) 656px, (min-width: 1024px) 50vw, calc(100vw - 5.25rem)"
                  />
                </div>
                <div className="m-cell max-lg:py-4 lg:flex lg:flex-col lg:justify-center">
                  <Meta project={featured} className="text-foreground" />
                  <h3 className="m-display mt-3 text-[2.5rem] sm:text-[3rem]">{featured.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{featured.description}</p>
                  <Chips tech={featured.tech} className="mt-4" />
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {featured.links.map((link) => (
                      <TextLink key={link.href} href={link.href}>
                        {link.label}
                      </TextLink>
                    ))}
                  </div>
                </div>
              </div>
              <Rule />
            </div>
          )}

          <div className="m-frame">
            <Rule />
            <ul className="grid lg:grid-cols-3 lg:gap-x-(--cell-gap)">
              {otherProjects.map((project) => (
                <li key={project.slug} className="m-cell">
                  <div className="grid grid-cols-[2fr_3fr] items-start gap-x-3 lg:block">
                    <Cover project={project} sizes="(min-width: 1280px) 363px, (min-width: 1024px) 27vw, 120px" />
                    <div className="lg:mt-3">
                      <Meta project={project} stacked />
                      <h3 className="m-display mt-1.5 text-xl lg:text-2xl">{project.name}</h3>
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:mt-1.5">{project.description}</p>
                  <Chips tech={project.tech} className="mt-3" />
                  {project.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                      {project.links.map((link) => (
                        <TextLink key={link.href} href={link.href} className="text-sm">
                          {link.label}
                        </TextLink>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <Rule />
          </div>
        </section>

        <section id="services" aria-labelledby="cs-services" className="scroll-mt-6">
          <div className="m-frame">
            <Rule />
            <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-(--cell-gap)">
              <div className="m-cell">
                <h2 id="cs-services" className="m-label text-foreground">
                  Services
                </h2>
                <p className="m-display mt-3 text-[2rem] leading-[1.05] sm:text-[2.5rem]">
                  I build websites, small automations and web applications.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{audience}</p>
                {booking.url && (
                  <QuietLink href={booking.url} className="mt-6">
                    {booking.label}
                  </QuietLink>
                )}
              </div>
              <ul className="m-cell">
                {serviceList.map((service) => (
                  <li
                    key={service.id}
                    className="border-b border-(--rule-strong) py-4 first:pt-0 last:border-b-0 last:pb-0 lg:py-5"
                  >
                    <h3 className="m-display text-2xl">{service.name}</h3>
                    <p className="m-mono mt-1.5 text-xs leading-snug text-pretty text-muted-foreground">
                      {service.scope}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Rule />
          </div>

          <div className="m-frame">
            <Rule />
            <div className="m-cell py-3">
              <h3 className="m-label text-foreground">How a project runs</h3>
            </div>
            <Rule />
          </div>

          <div className="m-frame">
            <Rule />
            <ol className="grid lg:grid-cols-3 lg:gap-x-(--cell-gap)">
              {processSteps.map((step, index) => (
                <li key={step.name} className="m-cell">
                  <h4 className="flex items-baseline gap-2 font-medium">
                    <span className="m-mono text-xs text-muted-foreground">{index + 1}</span>
                    {step.name}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
            <Rule />
          </div>

          <div className="m-frame">
            <Rule />
            <div className="grid lg:grid-cols-2 lg:gap-x-(--cell-gap)">
              <div className="m-cell">
                <h3 className="text-sm font-medium">{maintenance.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{maintenance.summary}</p>
              </div>
              <div className="m-cell">
                <h3 className="text-sm font-medium">Working languages</h3>
                <p className="mt-1 text-sm text-muted-foreground">{workingLanguages}</p>
              </div>
            </div>
            <Rule />
          </div>
        </section>

        <MockBar page="/mock/contact-sheet" wrapClassName={band} />
      </div>
    </MockShell>
  );
}
