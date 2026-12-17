import {
  AudioLines,
  Hourglass,
  ListChecks,
  MailCheck,
  Mic,
  ShieldCheck,
  Upload,
  type LucideIcon,
} from 'lucide-react';

export interface Feature {
  title: string;
  body: string;
  icon: LucideIcon;
}

export const FEATURES: readonly Feature[] = [
  {
    title: 'Upload a recording',
    body: 'Choose an audio file from your device and upload it here. You will see progress while it uploads.',
    icon: Upload,
  },
  {
    title: 'Record live',
    body: 'Speak into your microphone and watch the words appear on screen as you talk. When you finish, the recording, transcript, title, and notes are saved together.',
    icon: Mic,
  },
  {
    title: 'From speech to text',
    body: 'Your recording is transcribed into readable text, in the language you spoke.',
    icon: AudioLines,
  },
  {
    title: 'Notes you can scan',
    body: 'The transcript is turned into a titled, structured summary, with decisions and action items separated out so they are easy to find later.',
    icon: ListChecks,
  },
  {
    title: 'Private to your account',
    body: 'Your recordings and notes belong to your account. Only you can open them when you are signed in.',
    icon: ShieldCheck,
  },
  {
    title: 'Verified sign-in',
    body: 'Confirm your email address once when you create your account, then sign in securely whenever you return.',
    icon: MailCheck,
  },
  {
    title: 'Made for long recordings',
    body: 'From a quick voice note to a full lecture, long recordings are turned into one complete transcript and a set of notes.',
    icon: Hourglass,
  },
] as const;

export function FeaturesGrid({ items }: { items: readonly Feature[] }) {
  return (
    <div className="mt-12 grid gap-10 md:grid-cols-3">
      {items.map((feature) => (
        <div key={feature.title} className="border-t-2 border-primary pt-6">
          <div className="grid size-12 place-items-center rounded-md bg-mist text-primary">
            <feature.icon className="size-5" aria-hidden="true" />
          </div>
          <h3 className="mt-5 font-display text-h3 font-semibold text-ink">{feature.title}</h3>
          <p className="mt-3 text-body text-ink">{feature.body}</p>
        </div>
      ))}
    </div>
  );
}
