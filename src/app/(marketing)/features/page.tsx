import type { Metadata } from 'next';
import { FEATURES, FeaturesGrid } from '@/components/marketing/features-grid';
import { FinalCta } from '@/components/marketing/final-cta';
import { Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Upload audio recordings or record live and get back a transcript, structured notes, and a summarized title, private to your account.',
};

const handling = [
  {
    term: 'Your recordings',
    definition:
      'Your original recording is kept with your note so you can play it back anytime.',
  },
  {
    term: 'Private by default',
    definition:
      'Your recordings and notes are private to your account. Nobody else can open them from your sign-in, and they are never published at public links.',
  },
  {
    term: 'Deleting',
    definition:
      'Deleting a note also deletes its recording. There is no recycle bin, so deleting cannot be undone.',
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
            A simple workspace for recordings: upload audio or record live, follow
            progress, and read the finished notes.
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
              or record anything.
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
