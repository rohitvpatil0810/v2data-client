import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  tone?: 'paper' | 'white' | 'deep';
  ariaLabelledby?: string;
  id?: string;
  className?: string;
  children: ReactNode;
}

const tones = {
  paper: 'bg-paper',
  white: 'bg-white',
  deep: 'bg-primary-deep text-paper',
} as const;

/** Page section with the standard vertical rhythm (SKILL.md section 5). */
export function Section({ tone = 'paper', ariaLabelledby, id, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={ariaLabelledby} className={cn('section', tones[tone], className)}>
      <div className="container-site">{children}</div>
    </section>
  );
}
