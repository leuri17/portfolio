'use client';

import { Copy01Icon, MailIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import LinkButton from '@/components/ui/LinkButton';
import Section from '@/components/ui/Section';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { site } from '@/data/site';
import { copyEmail } from '@/lib/utils';

const CallToActionSection = () => {
  return (
    <Section id="contact" className="items-center gap-10">
      <Badge variant={'outline'} className="text-xs font-semibold px-3 py-4.5 gap-1.5">
        <span>Let&apos;s collaborate</span>
      </Badge>

      <div className="text-center flex flex-col items-center">
        <h2 className="text-5xl font-extrabold tracking-tight mb-4 sm:text-7xl lg:text-8xl">
          Interested in working together?
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed max-w-xl sm:text-xl md:mb-12 md:text-2xl">
          {site.jobTitle} <span className="text-foreground font-medium">since {site.careerStartYear}</span>, building
          modern web applications with React and Java. Based in {site.location} and open to roles and freelance
          projects.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <LinkButton
          href={`mailto:${site.email}`}
          label="Get in touch"
          variant="button"
          className="font-semibold text-lg bg-primary text-primary-foreground hover:bg-brand-text hover:scale-105"
          icon={MailIcon}
          iconSize={6}
          size="xl"
        />
        <Button
          variant="outline"
          size="icon-lg"
          className="size-12"
          aria-label="Copy email address"
          onClick={copyEmail}
        >
          <HugeiconsIcon icon={Copy01Icon} className="size-6" strokeWidth={2} />
        </Button>
      </div>
    </Section>
  );
};

export default CallToActionSection;
