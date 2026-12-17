import Link from 'next/link';
import { FileAudio } from 'lucide-react';
import type { NoteWithFile } from '@/lib/api/types';
import { formatDateTime } from '@/lib/format';
import { LanguageBadge } from '@/components/ui/language-badge';
import { StatusBadge } from './status-badge';

/** Editorial list row (SKILL.md section 6): icon tile, title link, real metadata. */
export function NoteRow({ note }: { note: NoteWithFile }) {
  const title = note.title?.trim() ? note.title.trim() : note.originalFilename.replace(/\.[^.]+$/, '');
  const preview = note.generatedNotes
    ?.split('\n')
    .map((line) => line.trim().replace(/^([-*•])\s+/, ''))
    .find((line) => line && line.toLowerCase() !== title.toLowerCase());
  const statusHint =
    note.notesStatus === 'IN_QUEUE'
      ? 'Waiting to start'
      : note.notesStatus === 'PROCESSING'
        ? 'Transcribing your recording…'
        : note.notesStatus === 'FAILED'
          ? 'Processing did not finish'
          : null;

  return (
    <li className="flex items-center gap-4 py-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-md bg-mist text-primary">
        <FileAudio className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <Link
          href={`/dashboard/notes/${note.id}`}
          title={note.originalFilename}
          className="block truncate font-display text-body font-semibold text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {title}
        </Link>
        {preview ? (
          <span className="mt-0.5 block truncate text-small text-muted">{preview}</span>
        ) : statusHint ? (
          <span className="mt-0.5 block truncate text-small text-muted">{statusHint}</span>
        ) : null}
        <span className="mt-0.5 flex flex-wrap items-center gap-2 text-small text-muted">
          <span className="truncate">{formatDateTime(note.createdAt)}</span>
          {note.detectedLanguage ? <LanguageBadge code={note.detectedLanguage} /> : null}
        </span>
      </span>
      <StatusBadge status={note.notesStatus} />
    </li>
  );
}
