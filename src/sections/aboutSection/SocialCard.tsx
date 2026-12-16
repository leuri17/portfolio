'use client';

import { Copy01Icon, GithubIcon, LinkedinIcon, MailIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import LinkButton from '@/components/ui/LinkButton';
import ListDot from '@/components/ui/ListDot';
import { Button } from '@/components/ui/button';

import { Card, CardContent } from '@/components/ui/card';
import { site } from '@/data/site';
import { copyEmail } from '@/lib/utils';

const SocialCard = () => {
  return (
    <Card className="ring-0">
      <CardContent className="flex flex-col items-center md:items-baseline">
        <p className="uppercase font-bold text-muted-foreground tracking-widest mb-4">Let&apos;s connect</p>
        <div className="flex items-center gap-2 text-muted-foreground sm:gap-4">
          <LinkButton href={site.socials.github} label="GitHub" variant="link" icon={GithubIcon} size="sm" />
          <ListDot />
          <LinkButton href={site.socials.linkedin} label="LinkedIn" variant="link" icon={LinkedinIcon} size="sm" />
          <ListDot />
          <LinkButton href={`mailto:${site.email}`} label="Email" variant="link" icon={MailIcon} size="sm" />
          <Button variant="ghost" size="icon-sm" aria-label="Copy email address" onClick={copyEmail}>
            <HugeiconsIcon icon={Copy01Icon} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SocialCard;
