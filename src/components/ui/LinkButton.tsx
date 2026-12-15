import { HugeiconsIcon, IconSvgElement } from '@hugeicons/react';
import { type MouseEvent } from 'react';

import { cn } from '@/lib/utils';

import { buttonVariants } from './button';

type BaseLinkButton = {
  className?: string;
  variant: 'link' | 'button' | 'outline';
  label: string;
  icon?: IconSvgElement;
  iconSize?: 4 | 5 | 6;
  download?: string;
  size?: 'sm' | 'default' | 'xs' | 'lg' | 'xl';
};

type UrlLinkButton = BaseLinkButton & {
  href: string;
  onClick?: never;
};

type FunctionLinkButton = BaseLinkButton & {
  href?: never;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
};

type LinkButtonProps = UrlLinkButton | FunctionLinkButton;

/** Spelled out per size: Tailwind only generates classes it can read as complete strings. */
const iconSizes = { 4: 'size-4', 5: 'size-5', 6: 'size-6' };

const LinkButton = ({
  className = '',
  variant = 'button',
  size = 'default',
  label,
  icon,
  iconSize = 4,
  onClick,
  ...props
}: LinkButtonProps) => {
  const isLink = variant === 'link';
  const isButton = variant === 'button';

  const styleVariant = isLink ? 'link' : isButton ? 'secondary' : 'outline';

  const handleAnchorClick = () => {
    if (props.href) {
      document.getElementById(props.href.substring(1))?.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const opensInNewTab = !!props.href && !props.href.startsWith('mailto:') && !props.href.startsWith('#');

  return (
    <a
      {...props}
      target={opensInNewTab ? '_blank' : undefined}
      rel={opensInNewTab ? 'noopener noreferrer' : undefined}
      className={cn(
        'cursor-pointer',
        buttonVariants({ variant: styleVariant, size }),
        isLink && 'flex-row-reverse p-0 text-muted-foreground hover:no-underline hover:text-foreground',
        className
      )}
      onClick={(ev) => {
        onClick?.(ev);

        if (props.href?.startsWith('#')) {
          ev.preventDefault();
          handleAnchorClick();
        }
      }}
    >
      <span className="tracking-wide">{label}</span>
      {icon && <HugeiconsIcon icon={icon} className={iconSizes[iconSize]} strokeWidth={isLink ? 2 : 2.5} />}
    </a>
  );
};

export default LinkButton;
