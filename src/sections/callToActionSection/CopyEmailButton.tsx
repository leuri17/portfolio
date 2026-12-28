'use client';

import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn, copyEmail } from '@/lib/utils';

const iconClass = 'absolute inset-0 size-5 transition-[opacity,scale] duration-[120ms] motion-reduce:transition-none';

/** Copies the address and swaps its icon for a check for a moment; the toast still announces the result. */
const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const copiedNow = await copyEmail();
    if (!copiedNow) return;

    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Button variant="outline" size="icon" className="size-11" aria-label="Copy email address" onClick={handleCopy}>
      <span className="relative size-5">
        <HugeiconsIcon
          icon={Copy01Icon}
          strokeWidth={2}
          aria-hidden="true"
          className={cn(iconClass, copied ? 'scale-50 opacity-0' : 'scale-100 opacity-100')}
        />
        <HugeiconsIcon
          icon={Tick02Icon}
          strokeWidth={2}
          aria-hidden="true"
          className={cn(iconClass, copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0')}
        />
      </span>
    </Button>
  );
};

export default CopyEmailButton;
