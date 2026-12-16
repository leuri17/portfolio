import { cn } from '@/lib/utils';

type ListDotProps = {
  className?: string;
};

const ListDot = ({ className }: ListDotProps) => {
  return <span aria-hidden="true" className={cn('bg-border size-1 rounded-full', className)} />;
};

export default ListDot;
