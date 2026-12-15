import { Section } from '@/components/ui/section';

const faqs = [
  {
    question: 'What happens to my recordings?',
    answer:
      'Recordings are uploaded to the backend and stored in Cloudflare R2 against your account. Playback uses signed URLs issued for your account, and you can delete a note and its recording from the workspace.',
  },
  {
    question: 'How long does transcription take?',
    answer:
      'It depends on the length of the recording and the current queue. The workspace shows each note as queued, processing, completed, or failed, and updates the status while work is running.',
  },
  {
    question: 'Which audio files can I upload?',
    answer:
      'Any audio file your browser can select. The backend checks the file content before storing it and rejects files that are not audio.',
  },
  {
    question: 'What does v2data cost?',
    answer:
      'v2data is free while it is in beta. If paid plans are introduced, they will be announced on the pricing page before they apply.',
  },
] as const;

export function Faq() {
  return (
    <Section tone="white" ariaLabelledby="faq-heading">
      <div className="max-w-3xl">
        <p className="eyebrow">Questions</p>
        <h2 id="faq-heading" className="mt-4 font-display text-h2 font-semibold text-ink">
          Straight answers
        </h2>
      </div>

      <div className="mt-10 max-w-3xl divide-y divide-line border-y border-line">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="cursor-pointer list-none font-display text-body font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              {faq.question}
            </summary>
            <p className="mt-3 text-body text-ink">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
