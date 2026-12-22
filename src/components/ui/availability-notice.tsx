import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'marketing' | 'app' | 'compact';

const contactLink = (
  <a
    href="https://rohitpatil.net/#contact"
    className="font-semibold text-primary underline-offset-4 hover:underline"
  >
    rohitpatil.net/#contact
  </a>
);

/**
 * Best-effort availability notice (SKILL.md section 3: status pairs icon,
 * text label, and tint, never colour alone). The marketing variant is for
 * the pricing panel, app is for the upload and live recording pages, and
 * compact is the shorter form shown when a note fails to process.
 */
export function AvailabilityNotice({
  variant = 'app',
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-md border border-line-strong bg-mist px-4 py-3',
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
      <div>
        <p className="font-display text-small font-semibold text-ink">Availability note</p>
        <p className="mt-1 text-small text-muted">
          {variant === 'marketing' && (
            <>
              While in beta, v2data has no plan limits of its own. Notes generation is best
              effort, though: it depends on upstream transcription services we do not
              control, and their usage limits may cause generation to fail or become
              unavailable at times. We cannot guarantee every recording will be processed
              successfully, and we are sorry for any inconvenience. You are welcome to try
              v2data, and suggestions can be sent to {contactLink}.
            </>
          )}
          {variant === 'app' && (
            <>
              Notes generation depends on upstream transcription services we do not
              control. This hobby side project has no plan limits of its own, but upstream
              usage limits may cause generation to fail or become unavailable at times, so
              we cannot guarantee every recording will be processed successfully. We are
              sorry for any inconvenience. You are welcome to try things out, and
              suggestions can be sent to {contactLink}.
            </>
          )}
          {variant === 'compact' && (
            <>
              Notes generation is best effort because it depends on upstream transcription
              services we do not control, so we cannot guarantee every recording will
              succeed. We are sorry for any inconvenience. Suggestions are welcome at{' '}
              {contactLink}.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
