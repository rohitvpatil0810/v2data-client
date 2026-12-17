import { Section } from '@/components/ui/section';

const steps = [
  {
    step: 'Step 1',
    title: 'Upload or record live',
    body: 'Choose an audio file from your device, or record yourself speaking and watch the words appear as you go. It is saved privately to your account.',
  },
  {
    step: 'Step 2',
    title: 'Transcription and notes',
    body: 'Your recording is transcribed and structured into notes. You can watch its progress while it runs.',
  },
  {
    step: 'Step 3',
    title: 'Read the notes',
    body: 'Open the finished note to read the structure, play the original recording, and search across your notes.',
  },
] as const;

export function HowItWorks() {
  return (
    <Section tone="paper" id="how-it-works" ariaLabelledby="how-it-works-heading">
      <div className="max-w-3xl">
        <p className="eyebrow">How it works</p>
        <h2 id="how-it-works-heading" className="mt-4 font-display text-h2 font-semibold text-ink">
          Three steps, from recording to notes
        </h2>
      </div>

      <ol className="mt-12 grid gap-10 md:grid-cols-3">
        {steps.map((item) => (
          <li key={item.step} className="border-t-2 border-primary pt-6">
            <p className="font-display text-small font-semibold text-primary">{item.step}</p>
            <h3 className="mt-3 font-display text-h3 font-semibold text-ink">{item.title}</h3>
            <p className="mt-3 text-body text-ink">{item.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
