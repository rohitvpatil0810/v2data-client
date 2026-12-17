import { CheckCircle2, FileAudio, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';

const facts = [
  { label: 'You provide', value: 'A recording file, or your live voice' },
  { label: 'You get', value: 'A transcript, structured notes, and a title' },
  { label: 'Privacy', value: 'Only you can access your recordings' },
] as const;

const sampleNotes = [
  'Launch moved to the second week of next month.',
  'Priya to confirm the final budget figures.',
  'Next recording scheduled for Friday standup.',
] as const;

export function Hero() {
  return (
    <Section tone="paper">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="eyebrow">Voice to structured notes</p>
          <h1 className="mt-5 font-display text-display font-semibold text-ink">
            Recordings, turned into clear notes.
          </h1>
          <p className="mt-6 max-w-prose text-lead text-muted">
            Upload an audio recording, or record live and watch the words appear as you
            speak. Either way, v2data turns them into structured notes you can read and
            search.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/register">Upload a recording</Button>
            <Button href="/register" variant="secondary">
              <Mic className="size-4" aria-hidden="true" />
              Record live
            </Button>
          </div>
        </div>

        <figure>
          <div className="rounded-lg border border-line bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-md bg-mist text-primary">
                  <FileAudio className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-small font-semibold text-ink">
                    standup-recording.mp3
                  </span>
                  <span className="block text-small text-muted">Sample output</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-mist px-2.5 py-1 text-small font-semibold text-primary">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Completed
              </span>
            </div>

            <h2 className="mt-6 font-display text-h3 font-semibold text-ink">
              Weekly standup notes
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-body text-ink">
              {sampleNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>

            <div className="mt-6 border-t border-line pt-4">
              <p className="text-small font-semibold text-primary">Transcript excerpt</p>
              <p className="mt-2 text-small text-muted">
                We agreed to move the launch so the team has a full week for final review
                before release.
              </p>
            </div>
          </div>
          <figcaption className="mt-3 text-small text-muted">
            Sample output from a test recording. Your notes keep your own wording.
          </figcaption>
        </figure>
      </div>

      <dl className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="font-display text-eyebrow font-semibold tracking-eyebrow text-primary uppercase">
              {fact.label}
            </dt>
            <dd className="mt-2 text-body text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
