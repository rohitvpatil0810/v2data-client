import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'text';

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  href?: string;
  variant?: Variant;
  children: ReactNode;
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-md font-display text-body font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-primary px-6 text-white hover:bg-primary-deep focus-visible:outline-primary',
  secondary:
    'border border-primary bg-transparent px-6 text-primary hover:bg-mist focus-visible:outline-primary',
  text: 'px-2 text-primary underline-offset-4 hover:underline focus-visible:outline-primary',
};

/**
 * Action primitive (SKILL.md section 6). Renders a Next Link when `href`
 * is given, otherwise a button. On dark grounds callers pass a className
 * override (for example paper fill) because the primary outline is
 * invisible on primary backgrounds.
 */
export function Button({
  href,
  variant = 'primary',
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
