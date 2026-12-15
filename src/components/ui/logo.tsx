import { cn } from '@/lib/utils';

interface LogoProps {
  /** `onLight` for paper/white grounds, `onDark` for primary-deep grounds. */
  tone?: 'onLight' | 'onDark';
  className?: string;
}

/**
 * v2data lockup: stroke monogram (lowercase v in primary/paper, 2 in signal)
 * plus the wordmark rendered as HTML text (SKILL.md section 6, Logo).
 * Mark geometry and clear-space rules: docs/logo.md.
 */
export function Logo({ tone = 'onLight', className }: LogoProps) {
  const onDark = tone === 'onDark';
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 72 64"
        aria-hidden="true"
        className="h-7 w-auto shrink-0"
        focusable="false"
      >
        <path
          d="M11 26 L22 48 L33 26"
          fill="none"
          stroke={onDark ? '#F5F2EB' : '#2C4F5E'}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M44 22 C44 13 60 13 60 23 C60 31 52 35 46 39 C42.5 41.3 41 43.5 41 48 L60 48"
          fill="none"
          stroke="#A67B35"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          'font-display text-xl font-bold whitespace-nowrap tracking-tight',
          onDark ? 'text-paper' : 'text-primary',
        )}
      >
        v2data
      </span>
    </span>
  );
}
