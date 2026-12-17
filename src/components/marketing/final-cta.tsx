import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';

export function FinalCta() {
  return (
    <Section tone="deep" ariaLabelledby="final-cta-heading">
      <div className="max-w-3xl">
        <h2 id="final-cta-heading" className="font-display text-h2 font-semibold text-paper">
          Your next recording could already be notes.
        </h2>
        <p className="mt-4 text-lead text-paper/80">
          Create a free beta account, verify your email, and record or upload your first
          recording.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            href="/register"
            className="bg-paper text-primary-deep hover:bg-white focus-visible:outline-paper"
          >
            Upload a recording
          </Button>
          <Button
            href="/login"
            variant="text"
            className="text-paper underline-offset-4 hover:underline focus-visible:outline-paper"
          >
            Sign in
          </Button>
        </div>
      </div>
    </Section>
  );
}
