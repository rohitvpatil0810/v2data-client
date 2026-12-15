import type { Metadata } from 'next';
import { FEATURES, FeaturesGrid } from '@/components/marketing/features-grid';
import { FinalCta } from '@/components/marketing/final-cta';
import { Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Upload audio in the browser, transcribe it with Cloudflare Workers AI, and read structured notes stored in Cloudflare R2 behind signed links.',
};

const handling = [
  {
    term: 'Storage',
    definition:
      'Recordings are stored in Cloudflare R2 against your account after the backend validates that the uploaded content is audio.',
  },
  {
    term: 'Access',
    definition:
      'Playback uses signed URLs issued for your account. Recordings are not published at public links.',
  },
  {
    term: 'Deletion',
    definition:
      'Deleting a note from the workspace removes the note record. File deletion is available from the same account area.',
  },
] as const;

export default function FeaturesPage() {
  return (
    <>
      <Section tone="paper">
        <div className="max-w-3xl">
          <p className="eyebrow">Features</p>
          <h1 className="mt-4 font-display text-h1 font-semibold text-ink">
            Everything between recording and notes
          </h1>
          <p className="mt-4 text-lead text-muted">
            v2data is a Spring Boot API with a browser workspace: upload audio, follow the
            transcription status, then read the structured notes.
          </p>
        </div>
      </Section>

      <Section tone="white" ariaLabelledby="all-features-heading">
        <h2 id="all-features-heading" className="sr-only">
          All features
        </h2>
        <FeaturesGrid items={FEATURES} />
      </Section>

      <Section tone="paper" ariaLabelledby="handling-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div>
            <p className="eyebrow">Your recordings</p>
            <h2 id="handling-heading" className="mt-4 font-display text-h2 font-semibold text-ink">
              How recordings are handled
            </h2>
            <p className="mt-4 text-lead text-muted">
              Plain facts about storage, access, and deletion, stated before you upload
              anything.
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {handling.map((item) => (
              <div key={item.term} className="py-6 first:pt-0 lg:first:pt-6">
                <dt className="font-display text-h3 font-semibold text-ink">{item.term}</dt>
                <dd className="mt-2 text-body text-ink">{item.definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
