import Link from 'next/link';
import { FileAudio } from 'lucide-react';
import type { NoteWithFile } from '@/lib/api/types';
import { formatDateTime } from '@/lib/format';
import { StatusBadge } from './status-badge';

/** Editorial list row (SKILL.md section 6): icon tile, title link, real metadata. */
export function NoteRow({ note }: { note: NoteWithFile }) {
  return (
    <li className="flex items-center gap-4 py-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-md bg-mist text-primary">
        <FileAudio className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <Link
          href={`/dashboard/notes/${note.id}`}
          className="block truncate font-display text-body font-semibold text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {note.originalFilename}
        </Link>
        <span className="mt-1 block truncate text-small text-muted">
          {note.originalFilename} · {formatDateTime(note.createdAt)}
        </span>
      </span>
      <StatusBadge status={note.notesStatus} />
    </li>
  );
}
