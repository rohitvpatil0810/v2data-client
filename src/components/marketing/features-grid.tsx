import {
  AudioLines,
  Braces,
  ListChecks,
  MailCheck,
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
    body: 'Send an audio file from the browser. The backend validates the file content before anything is stored.',
    icon: Upload,
  },
  {
    title: 'Transcription that keeps the words',
    body: 'Speech to text runs through Cloudflare Workers AI, using the Whisper large v3 Turbo model named in the backend README.',
    icon: AudioLines,
  },
  {
    title: 'Structured notes',
    body: 'The transcript is turned into titled notes with the decisions and action items separated out, ready to read or search.',
    icon: ListChecks,
  },
  {
    title: 'Storage with signed links',
    body: 'Recordings are stored in Cloudflare R2. Downloads use short-lived signed URLs tied to your account, not public links.',
    icon: ShieldCheck,
  },
  {
    title: 'Email-verified accounts',
    body: 'Accounts confirm their email address before sign in, and sessions use short-lived access tokens with refresh tokens.',
    icon: MailCheck,
  },
  {
    title: 'An API you can inspect',
    body: 'The Spring Boot backend publishes OpenAPI documentation, so request and response shapes are never guesswork.',
    icon: Braces,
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
