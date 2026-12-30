import Link from 'next/link';
import type { ReactNode } from 'react';

const styles = {
  /** Main action on light backgrounds. */
  primary: 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700',
  /** Main action on teal. */
  light: 'bg-white text-primary-500 hover:bg-primary-50 active:bg-primary-100',
  outline:
    'border border-grey-400 bg-white text-primary-500 hover:border-primary-500 hover:bg-primary-50 active:bg-primary-100',
  outlineOnTeal:
    'border border-primary-300 bg-primary-500 text-white hover:border-white hover:bg-primary-600 active:bg-primary-700',
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
  /** Extra words for screen readers, e.g. which project "View project" opens. */
  label?: string;
};

const isInternal = (href: string) => href.startsWith('/');
const isWeb = (href: string) => href.startsWith('http');
const newTab = { target: '_blank', rel: 'noreferrer' };

export function Button({ href, children, variant = 'primary', className = '', label }: Props) {
  const classes = `inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 font-semibold whitespace-nowrap transition-colors ${styles[variant]} ${className}`;
  return isInternal(href) ? (
    <Link href={href} className={classes} aria-label={label}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes} aria-label={label} {...(isWeb(href) ? newTab : {})}>
      {children}
    </a>
  );
}

export function TextLink({ href, children, className = '', label }: Omit<Props, 'variant'>) {
  const classes = `inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 transition-[text-decoration-thickness] hover:decoration-2 ${className}`;
  return isInternal(href) ? (
    <Link href={href} className={classes} aria-label={label}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes} aria-label={label} {...(isWeb(href) ? newTab : {})}>
      {children}
    </a>
  );
}
