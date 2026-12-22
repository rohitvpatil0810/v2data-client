import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const included = [
  'Live recording with on-screen transcript',
  'Transcription and structured notes',
  'Original recording playback',
  'Email-verified account',
] as const;

export function PricingPanel() {
  return (
    <div className="rounded-lg border border-line bg-white p-8">
      <h3 className="font-display text-h3 font-semibold text-ink">Beta</h3>
      <p className="mt-3">
        <span className="font-display text-h1 font-semibold text-primary">Free</span>
        <span className="ml-2 text-body text-muted">while v2data is in beta</span>
      </p>
      <ul className="mt-6 space-y-3">
        {included.map((item) => (
          <li key={item} className="flex items-start gap-3 text-body text-ink">
            <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <Button href="/register" className="mt-8 w-full">
        Create account
      </Button>
      <p className="mt-4 text-small text-muted">
        Paid plans, if introduced, will be announced on this page before they apply. No
        payment details are collected in beta.
      </p>
      <p className="mt-4 text-small text-muted">
        While in beta, v2data has no plan limits of its own. Notes generation is best
        effort, though: it depends on upstream transcription services we do not control,
        and their usage limits may cause generation to fail or become unavailable at
        times. We cannot guarantee every recording will be processed successfully, and we
        are sorry for any inconvenience. You are welcome to try v2data, and suggestions
        can be sent to{' '}
        <a
          href="https://rohitpatil.net/#contact"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          rohitpatil.net/#contact
        </a>
        .
      </p>
    </div>
  );
}
