'use client';

import { Copy01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { Button } from '@/components/ui/button';
import { copyEmail } from '@/lib/utils';

const CopyEmailButton = () => {
  return (
    <Button variant="outline" size="icon" className="size-11" aria-label="Copy email address" onClick={copyEmail}>
      <HugeiconsIcon icon={Copy01Icon} className="size-5" strokeWidth={2} aria-hidden="true" />
    </Button>
  );
};

export default CopyEmailButton;
