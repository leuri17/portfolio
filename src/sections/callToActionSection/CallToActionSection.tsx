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
      <Badge
        variant={'outline'}
        className="border-destructive/30 text-xs text-destructive font-semibold tracking-widest px-3 py-4.5 uppercase gap-1.5"
      >
        <span>Let&apos;s collaborate</span>
      </Badge>

      <div className="text-center flex flex-col items-center">
        <h2 className="text-5xl font-extrabold tracking-tight mb-4 uppercase sm:text-7xl lg:text-8xl">
          Interested in{' '}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-destructive">
            working together?
          </span>
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed max-w-xl sm:text-xl md:mb-12 md:text-2xl">
          Software Engineer <span className="text-slate-100 font-medium">since {site.careerStartYear}</span>, building
          modern web applications with React and Java. Based in {site.location} and open to roles and freelance
          projects.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <LinkButton
          href={`mailto:${site.email}`}
          label="Get in touch"
          variant="button"
          className="font-semibold text-lg bg-linear-to-br from-primary to-destructive hover:scale-105"
          icon={MailIcon}
          iconSize={6}
          size="xl"
        />
        <Button
          variant="outline"
          size="icon-lg"
          className="size-12 rounded-full"
          aria-label="Copy email address"
          onClick={copyEmail}
        >
          <HugeiconsIcon icon={Copy01Icon} className="size-6" strokeWidth={2.5} />
        </Button>
      </div>
    </Section>
  );
};

export default CallToActionSection;
