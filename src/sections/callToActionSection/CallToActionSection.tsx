import { MailIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { buttonVariants } from '@/components/ui/button';
import { contactCopy } from '@/data/contact';
import { booking } from '@/data/services';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

import ContactForm from './ContactForm';
import CopyEmailButton from './CopyEmailButton';

const labelClass = 'font-mono text-[0.8125rem] leading-[1.45]';

/** The contact band: the form, and the two other ways to reach me. */
const CallToActionSection = () => {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="frame">
        <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-x-(--cell-gap)">
          <div className="cell">
            <h2 id="contact-title" className={cn(labelClass, 'text-foreground')}>
              {contactCopy.label}
            </h2>
            <p className="display mt-3 text-[2rem] leading-[1.08] sm:text-[2.25rem] lg:text-[2.5rem]">
              {contactCopy.headline}
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{contactCopy.replyPromise}</p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-4')}
              >
                <HugeiconsIcon icon={MailIcon} className="size-5" strokeWidth={2} aria-hidden="true" />
                {contactCopy.emailAction}
              </a>
              <CopyEmailButton />
            </div>
            {booking.url ? (
              <p className="mt-4">
                <a
                  href={booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-text underline underline-offset-4 hover:decoration-2"
                >
                  {booking.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            ) : null}
          </div>

          <div className="cell">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;
