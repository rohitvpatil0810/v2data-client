import type { Metadata } from 'next';
import { FinalCta } from '@/components/marketing/final-cta';
import { PricingPanel } from '@/components/marketing/pricing-panel';
import { Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'v2data is free while it is in beta: upload recordings, transcription, and structured notes at no cost. No payment details are collected.',
};

const notes = [
  {
    term: 'During beta',
    definition:
      'Every account gets the full flow at no cost: recording upload, transcription, structured notes, and playback of the original recording.',
  },
  {
    term: 'Payment details',
    definition:
      'None are collected in beta. Creating an account needs only a name, an email address, and a password.',
  },
  {
    term: 'After beta',
    definition:
      'If paid plans are introduced, pricing and limits will be published on this page before they apply to existing accounts.',
  },
] as const;

export default function PricingPage() {
  return (
    <>
      <Section tone="paper">
        <div className="max-w-3xl">
          <p className="eyebrow">Pricing</p>
          <h1 className="mt-4 font-display text-h1 font-semibold text-ink">
            Free while v2data is in beta
          </h1>
          <p className="mt-4 text-lead text-muted">
            One beta plan, the full flow, no payment details. This page will change before
            any price applies.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <PricingPanel />
          <dl className="divide-y divide-line border-y border-line">
            {notes.map((item) => (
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
