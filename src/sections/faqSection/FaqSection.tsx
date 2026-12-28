import { Minus, Plus } from 'lucide-react';

import { Icon } from '@/components/Icon';
import { faqList } from '@/data/faq';
import { cn } from '@/lib/utils';

const labelClass = 'font-mono text-[0.8125rem] leading-[1.45]';

/** The questions clients ask before the first call, as native disclosures so the answers need no JavaScript. */
const FaqSection = () => {
  return (
    <section id="faq" aria-labelledby="faq-title">
      <div className="frame">
        <div className="cell py-3">
          <h2 id="faq-title" className={cn(labelClass, 'text-foreground')}>
            FAQ
          </h2>
        </div>
      </div>

      <div className="frame">
        <ul>
          {faqList.map((entry) => (
            <li key={entry.id} className="border-t border-rule-strong first:border-t-0">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 lg:py-8 [&::-webkit-details-marker]:hidden">
                  <span className="text-lg">{entry.question}</span>
                  <Icon
                    icon={Plus}
                    className="size-5 shrink-0 text-muted-foreground group-hover:text-foreground group-open:hidden"
                  />
                  <Icon
                    icon={Minus}
                    className="hidden size-5 shrink-0 text-muted-foreground group-hover:text-foreground group-open:block"
                  />
                </summary>
                <p className="max-w-[70ch] pb-4 leading-relaxed text-muted-foreground lg:pb-8">{entry.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FaqSection;
