'use client';

import { useEffect, useState } from 'react';

import { site } from '@/data/site';

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'Europe/Amsterdam',
});

/** The signature element: local time, availability and what Leuri is building now. */
const StatusStrip = () => {
  const [time, setTime] = useState<string>();

  useEffect(() => {
    const update = () => setTime(timeFormatter.format(new Date()));
    update();
    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border-b border-rule-strong">
      <p className="band flex flex-wrap items-center gap-x-3 gap-y-1 py-2 font-mono text-[0.8125rem] leading-[1.45] text-muted-foreground md:gap-x-4">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-brand-text" aria-hidden="true" />
          <time className="inline-block w-[5ch] tabular-nums text-foreground" dateTime={time}>
            {time}
          </time>
          {site.location}
        </span>
        <span>
          <span aria-hidden="true" className="hidden md:inline">
            ·&nbsp;
          </span>
          {site.availability.roles}
        </span>
        <span>
          <span aria-hidden="true" className="hidden md:inline">
            ·&nbsp;
          </span>
          {site.availability.freelance}
        </span>
        <span>
          <span aria-hidden="true" className="hidden md:inline">
            ·&nbsp;
          </span>
          Now: <span translate="no">{site.now}</span>
        </span>
      </p>
    </div>
  );
};

export default StatusStrip;
