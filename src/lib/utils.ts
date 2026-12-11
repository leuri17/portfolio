import { toast } from 'sonner';

export { cn } from 'cn';

export const copyEmail = async () => {
  try {
    navigator.clipboard.writeText('leuri77@gmail.com');
    toast.success('Email copied successfully!');
  } catch (_err) {
    toast.error('Failed to copy email. Please try again.');
  }
};
