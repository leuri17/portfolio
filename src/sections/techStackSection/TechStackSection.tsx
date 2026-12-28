import { techStackHeadline, techStackList } from '@/data/techStack';
import { cn } from '@/lib/utils';

const labelClass = 'font-mono text-[0.8125rem] leading-[1.45]';

/** What I build with, in three groups, each one a row of name, stack and what it is for. */
const TechStackSection = () => {
  return (
    <section id="stack" aria-labelledby="stack-title">
      <div className="frame">
        <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-x-(--cell-gap)">
          <div className="cell">
            <h2 id="stack-title" className={cn(labelClass, 'text-foreground')}>
              Stack
            </h2>
            <p className="display mt-3 text-[2rem] leading-[1.08] sm:text-[2.25rem] lg:text-[2.5rem]">
              {techStackHeadline}
            </p>
          </div>

          <div className="cell">
            <ul>
              {techStackList.map((group) => (
                <li
                  key={group.name}
                  className="border-t border-rule-strong py-4 first:border-t-0 first:pt-0 last:pb-0 lg:py-5"
                >
                  <h3 className="display text-[1.5rem] sm:text-[1.75rem]">{group.name}</h3>
                  <p className={cn(labelClass, 'mt-1 text-muted-foreground')} translate="no">
                    {group.items.join(' · ')}
                  </p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{group.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
