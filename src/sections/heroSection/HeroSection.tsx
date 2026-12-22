import { buttonVariants } from '@/components/ui/button';
import { availabilityLine, site } from '@/data/site';
import { cn } from '@/lib/utils';

const [firstName, ...restName] = site.alternateName.split(' ');

const HeroSection = () => {
  return (
    <section className="frame border-b border-rule-strong" aria-labelledby="hero-title">
      <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-(--cell-gap)">
        <div className="cell">
          <h1 id="hero-title">
            <span className="display block text-[3.5rem] sm:text-[5rem] lg:text-[6rem]">
              <span className="hero-word inline-block">{firstName}</span> <br />
              <span className="hero-word inline-block" style={{ animationDelay: '40ms' }}>
                {restName.join(' ')}
              </span>
            </span>{' '}
            <span
              className="hero-word mt-3 block text-xl text-muted-foreground sm:text-2xl"
              style={{ animationDelay: '80ms' }}
            >
              {site.jobTitle}
            </span>
          </h1>
          <p className="mt-5 font-mono text-[0.8125rem] leading-[1.45] text-muted-foreground">
            {site.location}, {site.country} · since&nbsp;{site.careerStartYear}
          </p>
        </div>

        <div className="cell">
          <p className="flex items-start gap-2 font-mono text-[0.8125rem] leading-[1.45] text-muted-foreground">
            <span className="hero-dot mt-[0.34rem]" aria-hidden="true" />
            {availabilityLine}
          </p>
          <p className="mt-4 text-pretty text-lg leading-relaxed sm:text-xl">{site.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className={cn(buttonVariants({ variant: 'default', size: 'lg' }), 'h-11 px-4')}>
              See my work
            </a>
            <a href="#contact" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-4')}>
              Start a project
            </a>
          </div>
          <p className="mt-8 hidden font-mono text-xs leading-relaxed text-muted-foreground lg:block" translate="no">
            {site.knowsAbout.join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
