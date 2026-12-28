import { toast } from 'sonner';

import { site } from '@/data/site';

export { cn } from 'cn';

export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(site.email);
    toast.success('Email copied successfully!');
    return true;
  } catch (_err) {
    toast.error('Failed to copy email. Please try again.');
    return false;
  }
};
