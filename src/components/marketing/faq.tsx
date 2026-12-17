import { Section } from '@/components/ui/section';

const faqs = [
  {
    question: 'What happens to my recordings?',
    answer:
      'Your recording is kept privately with your account so you can play it back from the note. Only you can open it when you are signed in, and deleting a note also deletes its recording.',
  },
  {
    question: 'How long does transcription take?',
    answer:
      'It depends on the length of the recording and how busy transcription is. Your note shows whether it is waiting, being transcribed, ready, or failed, and updates while work is running.',
  },
  {
    question: 'Can I record live instead of uploading?',
    answer:
      'Yes. Open Record live, allow microphone access, and start speaking. The words appear on screen while you record. When you stop, v2data prepares the title and structured notes, and saves the recording with the note, just like an upload.',
  },
  {
    question: 'Which audio files can I upload?',
    answer:
      'Any audio file your browser can select, such as a recording from your phone or computer. Files that are not audio are turned away before processing starts.',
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
