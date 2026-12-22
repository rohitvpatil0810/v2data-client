'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Check, Copy, FileAudio, LoaderCircle, RotateCcw, Trash2, XCircle } from 'lucide-react';
import { ApiError } from '@/lib/api/client';
import { getFileSignedUrl } from '@/lib/api/files';
import { deleteNote, getNote, retryNote } from '@/lib/api/notes';
import { formatDateTime } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { LanguageBadge } from '@/components/ui/language-badge';
import { StatusBadge } from '@/components/notes/status-badge';
import { StructuredNotesText } from '@/components/notes/structured-notes-text';

function CopyTextButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!copied && !failed) return;
    const timer = setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 2_000);
    return () => clearTimeout(timer);
  }, [copied, failed]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setFailed(false);
      setCopied(true);
    } catch {
      setCopied(false);
      setFailed(true);
    }
  };

  return (
    <Button type="button" variant="secondary" onClick={onCopy} aria-live="polite">
      {copied ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
      {copied ? 'Copied' : failed ? 'Copy failed' : `Copy ${label}`}
    </Button>
  );
}

function TextPanel({
  heading,
  text,
  rich = false,
  title,
  copyText,
}: {
  heading: string;
  text: string;
  rich?: boolean;
  title?: string | null;
  copyText?: string;
}) {
  return (
    <section aria-label={heading} className="rounded-lg border border-line bg-white p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="font-display text-h2 font-semibold text-ink">{heading}</h2>
        {copyText && <CopyTextButton text={copyText} label="notes" />}
      </div>
      {rich ? (
        <StructuredNotesText text={text} title={title} />
      ) : (
        <p className="mt-4 max-w-prose text-body whitespace-pre-line text-ink">{text}</p>
      )}
    </section>
  );
}

export function NoteDetail() {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = Number(params.id);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [retryError, setRetryError] = useState<string | null>(null);

  const noteQuery = useQuery({
    queryKey: ['note', id],
    queryFn: () => getNote(id),
    enabled: Number.isFinite(id),
    refetchInterval: (query) =>
      query.state.data?.notesStatus === 'PROCESSING' || query.state.data?.notesStatus === 'IN_QUEUE'
        ? 3000
        : false,
  });

  const note = noteQuery.data;

  const signedUrlQuery = useQuery({
    queryKey: ['file-signed-url', note?.fileId],
    queryFn: () => getFileSignedUrl(note!.fileId),
    enabled: Boolean(note?.fileId),
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteNote(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
      router.push('/dashboard');
    },
    onError: (error) => {
      setDeleteError(
        error instanceof Error ? error.message : 'Delete failed. Please try again.',
      );
    },
  });

  const retryMutation = useMutation({
    mutationFn: () => retryNote(id),
    onSuccess: async () => {
      setRetryError(null);
      await queryClient.invalidateQueries({ queryKey: ['note', id] });
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: (error) => {
      setRetryError(
        error instanceof ApiError && error.status === 404
          ? 'This note could not be found. It may have been deleted.'
          : 'We could not start processing again. Please try again in a moment.',
      );
    },
  });

  if (!Number.isFinite(id)) {
    return (
      <p role="alert" className="text-body text-ink">
        This note address is not valid.
      </p>
    );
  }

  if (noteQuery.isPending) {
    return (
      <div aria-busy="true" className="max-w-3xl">
        <span className="sr-only">Loading note</span>
        <div className="h-9 w-1/2 rounded-md bg-mist motion-safe:animate-pulse" />
        <div className="mt-6 h-4 w-1/3 rounded bg-mist motion-safe:animate-pulse" />
        <div className="mt-10 space-y-3">
          <div className="h-4 w-full rounded bg-mist motion-safe:animate-pulse" />
          <div className="h-4 w-5/6 rounded bg-mist motion-safe:animate-pulse" />
          <div className="h-4 w-2/3 rounded bg-mist motion-safe:animate-pulse" />
        </div>
      </div>
    );
  }

  if (noteQuery.isError || !note) {
    return (
      <div className="max-w-3xl rounded-lg border border-line bg-white p-6">
        <h1 className="font-display text-h2 font-semibold text-ink">Note could not be loaded</h1>
        <p className="mt-2 text-body text-muted">
          {noteQuery.error instanceof ApiError && noteQuery.error.status === 404
            ? 'This note could not be found. It may have been deleted.'
            : 'We couldn\'t load this note right now. Please check your connection and try again.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button variant="secondary" onClick={() => noteQuery.refetch()}>
            Try again
          </Button>
          <Button href="/dashboard" variant="text">
            All notes
          </Button>
        </div>
      </div>
    );
  }

  const signedUrl = signedUrlQuery.data?.signedURL ?? null;
  const generatedTitle = note.title?.trim();
  const title = generatedTitle ? generatedTitle : note.originalFilename.replace(/\.[^.]+$/, '');
  const metadata = [generatedTitle ? note.originalFilename : null, formatDateTime(note.createdAt)]
    .filter(Boolean)
    .join(' · ');

  return (
    <div className="max-w-3xl">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 font-display text-body font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All notes
      </Link>

      <div className="mt-6 flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-md bg-mist text-primary">
          <FileAudio className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-h2 font-semibold break-words text-ink">{title}</h1>
          <p className="mt-1.5 text-small text-muted">{metadata}</p>
        </div>
        <span className="flex shrink-0 flex-col items-end gap-2">
          <StatusBadge status={note.notesStatus} />
          {note.detectedLanguage ? <LanguageBadge code={note.detectedLanguage} /> : null}
        </span>
      </div>

      {(note.notesStatus === 'IN_QUEUE' || note.notesStatus === 'PROCESSING') && (
        <div className="mt-8 flex items-start gap-3 rounded-lg border border-line bg-white p-6" role="status">
          <LoaderCircle className="mt-1 size-6 shrink-0 text-primary motion-safe:animate-spin" aria-hidden="true" />
          <div>
            <p className="font-display text-body font-semibold text-ink">
              {note.notesStatus === 'IN_QUEUE' ? 'Waiting to start' : 'Transcribing your recording'}
            </p>
            <p className="mt-1 text-small text-muted">
              {note.notesStatus === 'IN_QUEUE'
                ? 'Your recording is uploaded and in the queue. Transcription will start automatically. You can leave this page and come back later.'
                : 'We are converting your audio to text and preparing your notes. Longer recordings can take a few minutes. This page updates on its own, and you can close it and return later.'}
            </p>
          </div>
        </div>
      )}

      {note.notesStatus === 'FAILED' && (
        <div className="mt-8 rounded-lg border border-line bg-white p-6">
          <div className="flex items-center gap-3">
            <XCircle className="size-6 shrink-0 text-ink" aria-hidden="true" />
            <h2 className="font-display text-h3 font-semibold text-ink">
              We could not finish this recording
            </h2>
          </div>
          <p className="mt-3 text-body text-ink">
            This can happen if the file is not a playable audio recording, or if our
            transcription service was unavailable for a while. Check that the file plays
            normally, then upload it again. If it keeps failing, try a shorter or
            different recording.
          </p>
          <p className="mt-3 text-small text-muted">
            Notes generation is best effort because it depends on upstream transcription
            services we do not control, so we cannot guarantee every recording will
            succeed. We are sorry for any inconvenience. Suggestions are welcome at{' '}
            <a
              href="https://rohitpatil.net/#contact"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              rohitpatil.net/#contact
            </a>
            .
          </p>
          {retryError && (
            <p role="alert" className="mt-4 text-small font-medium text-ink">
              {retryError}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-4">
            <Button
              onClick={() => retryMutation.mutate()}
              disabled={retryMutation.isPending}
              aria-busy={retryMutation.isPending}
            >
              {retryMutation.isPending ? (
                <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
              ) : (
                <RotateCcw className="size-4" aria-hidden="true" />
              )}
              Retry processing
            </Button>
            <Button href="/dashboard/upload" variant="secondary">
              Upload a recording
            </Button>
          </div>
        </div>
      )}

      {note.notesStatus === 'COMPLETED' && (
        <div className="mt-8 space-y-6">
          {note.generatedNotes && (
            <TextPanel
              heading="Structured notes"
              text={note.generatedNotes}
              rich
              title={generatedTitle}
              copyText={
                generatedTitle &&
                !note.generatedNotes.trimStart().toLowerCase().startsWith(generatedTitle.toLowerCase())
                  ? `${generatedTitle}\n\n${note.generatedNotes}`
                  : note.generatedNotes
              }
            />
          )}
          {note.notes && <TextPanel heading="Your notes" text={note.notes} />}
          {note.transcription && (
            <section aria-label="Transcript" className="rounded-lg border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <details className="min-w-0 flex-1">
                  <summary className="cursor-pointer font-display text-h3 font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                    Transcript
                  </summary>
                  <p className="mt-4 max-w-prose text-body whitespace-pre-line text-ink">
                    {note.transcription}
                  </p>
                </details>
                <CopyTextButton text={note.transcription} label="transcript" />
              </div>
            </section>
          )}
        </div>
      )}

      <section aria-label="Original recording" className="mt-6 rounded-lg border border-line bg-white p-5 md:p-6">
        <h2 className="font-display text-h3 font-semibold text-ink">Original recording</h2>
        {signedUrl ? (
          <audio controls src={signedUrl} className="mt-4 w-full" preload="none">
            Your browser does not support audio playback.
          </audio>
        ) : signedUrlQuery.isPending ? (
          <p className="mt-3 text-small text-muted">Loading recording player…</p>
        ) : (
          <p className="mt-3 text-small text-muted">
            The recording link could not be loaded right now. Refresh the page to try again.
          </p>
        )}
      </section>

      <section aria-label="Delete note" className="mt-10 border-t border-line pt-6">
        {deleteError && (
          <p role="alert" className="mb-4 text-small font-medium text-ink">
            {deleteError}
          </p>
        )}
        {!confirmingDelete ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-h3 font-semibold text-ink">Delete this note</h2>
              <p className="mt-1 text-small text-muted">
                Deletes the note and its stored recording. This cannot be undone.
              </p>
            </div>
            <Button variant="secondary" onClick={() => setConfirmingDelete(true)}>
              <Trash2 className="size-4" aria-hidden="true" />
              Delete note
            </Button>
          </div>
        ) : (
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="font-display text-h3 font-semibold text-ink">
              Delete this note and its recording?
            </h2>
            <p className="mt-2 text-body text-muted">
              {note.originalFilename} and its stored recording will be deleted. This cannot
              be undone.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Button
                className="bg-ink text-white hover:bg-ink/90 focus-visible:outline-ink"
                onClick={() => deleteMutation.mutate()}
                disabled={deleteMutation.isPending}
                aria-busy={deleteMutation.isPending}
              >
                {deleteMutation.isPending && (
                  <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
                )}
                Delete note
              </Button>
              <Button variant="text" onClick={() => setConfirmingDelete(false)} disabled={deleteMutation.isPending}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
