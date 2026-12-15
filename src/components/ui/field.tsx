import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Form field wrapper (SKILL.md section 6): visible label, optional hint,
 * communicated error. Hint and error get predictable ids (`${id}-hint`,
 * `${id}-error`); pass them to the control as aria-describedby.
 */
export function Field({ id, label, required = false, hint, error, className, children }: FieldProps) {
  return (
    <div className={cn('form-field', className)}>
      <label htmlFor={id} className="mb-2 block font-display text-small font-semibold text-ink">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="text-signal-deep">
              {' '}
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-small text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-small font-medium text-ink" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
