import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="max-w-prose text-lg text-muted-foreground">The page you were looking for does not exist.</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/#projects" className={cn(buttonVariants({ variant: 'default', size: 'lg' }), 'h-11 px-5')}>
          See my work
        </Link>
        <Link href="/#contact" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5')}>
          Contact
        </Link>
      </div>
    </section>
  );
}
