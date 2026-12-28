import { buttonVariants } from '@/components/ui/button';
import {
  audience,
  booking,
  maintenance,
  processSteps,
  serviceList,
  servicesHeadline,
  workingLanguages,
} from '@/data/services';
import { cn } from '@/lib/utils';

const labelClass = 'font-mono text-[0.8125rem] leading-[1.45]';

/** The offer: what I build, how a project runs, and what happens after launch. */
const ServicesSection = () => {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="frame">
        <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-x-(--cell-gap)">
          <div className="cell">
            <h2 id="services-title" className={cn(labelClass, 'text-foreground')}>
              Services
            </h2>
            <p className="display mt-3 text-[2rem] leading-[1.08] sm:text-[2.25rem] lg:text-[2.5rem]">
              {servicesHeadline}
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{audience}</p>
            {booking.url ? (
              <a
                href={booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'mt-6 h-11 px-4')}
              >
                {booking.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>

          <div className="cell">
            <ul>
              {serviceList.map((service) => (
                <li
                  key={service.id}
                  className="border-t border-rule-strong py-4 first:border-t-0 first:pt-0 last:pb-0 lg:py-5"
                >
                  <h3 className="display text-[1.5rem] sm:text-[1.75rem]">{service.name}</h3>
                  <p className={cn(labelClass, 'mt-1 text-muted-foreground')}>{service.scope}</p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{service.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="frame">
        <div className="cell py-3">
          <h2 className={cn(labelClass, 'text-foreground')}>How a project runs</h2>
        </div>
      </div>

      <div className="frame">
        <ol className="grid lg:grid-cols-3 lg:gap-x-(--cell-gap)">
          {processSteps.map((step, index) => (
            <li key={step.name} className="cell">
              <h3 className="flex items-baseline gap-2 font-medium">
                <span className={cn(labelClass, 'text-muted-foreground')}>{index + 1}</span> {step.name}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="frame">
        <dl className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-(--cell-gap)">
          <div className="cell">
            <dt className="font-medium">{maintenance.name}</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{maintenance.summary}</dd>
          </div>
          <div className="cell">
            <dt className="font-medium">Working languages</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{workingLanguages}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default ServicesSection;
