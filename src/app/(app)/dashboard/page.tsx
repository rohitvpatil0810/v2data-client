'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { FileAudio, Mic, Search, Upload } from 'lucide-react';
import { getNotesPage } from '@/lib/api/notes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NoteRow } from '@/components/notes/note-row';

const PAGE_SIZE = 10;

function NotesSkeleton() {
  return (
    <div
      aria-busy="true"
      className="mt-6 divide-y divide-line rounded-lg border border-line bg-white px-5"
    >
      <span className="sr-only">Loading notes</span>
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="flex items-center gap-4 py-4" aria-hidden="true">
          <div className="size-12 shrink-0 rounded-md bg-mist motion-safe:animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/3 rounded bg-mist motion-safe:animate-pulse" />
            <div className="h-4 w-1/2 rounded bg-mist motion-safe:animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get('q') ?? '');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = value.trim();
    router.replace(query ? `/dashboard?q=${encodeURIComponent(query)}` : '/dashboard');
  };

  return (
    <form onSubmit={onSubmit} role="search" className="relative w-full sm:w-64">
      <label htmlFor="notes-search" className="sr-only">
        Search recordings by file name
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <Input
        id="notes-search"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search recordings"
        className="bg-white pl-9"
      />
    </form>
  );
}

function DashboardContent() {
  const searchParams = useSearchParams();
  const queryText = (searchParams.get('q') ?? '').trim().toLowerCase();
  const [page, setPage] = useState(0);

  const notesQuery = useQuery({
    queryKey: ['notes', page],
    queryFn: () => getNotesPage(page, PAGE_SIZE),
    refetchInterval: (query) => {
      const content = query.state.data?.content ?? [];
      return content.some((note) => note.notesStatus === 'IN_QUEUE' || note.notesStatus === 'PROCESSING')
        ? 3000
        : false;
    },
  });

  const data = notesQuery.data;
  const visible = (data?.content ?? []).filter((note) =>
    queryText
      ? note.originalFilename.toLowerCase().includes(queryText) ||
        (note.title?.toLowerCase().includes(queryText) ?? false)
      : true,
  );

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-h1 font-semibold text-ink">Notes</h1>
          <p className="mt-2 text-body text-muted">Your recordings and their structured notes.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <SearchForm />
          <Button href="/dashboard/upload">
            <Upload className="size-4" aria-hidden="true" />
            Upload recording
          </Button>
          <Button href="/dashboard/record" variant="secondary">
            <Mic className="size-4" aria-hidden="true" />
            Record live
          </Button>
        </div>
      </div>

      {notesQuery.isPending ? (
        <NotesSkeleton />
      ) : notesQuery.isError ? (
        <div className="mt-6 rounded-lg border border-line bg-white p-6">
          <h2 className="font-display text-h3 font-semibold text-ink">Notes could not be loaded</h2>
          <p className="mt-2 text-body text-muted">
            We could not load your notes right now. Please check your connection and try
            again.
          </p>
          <Button variant="secondary" className="mt-5" onClick={() => notesQuery.refetch()}>
            Try again
          </Button>
        </div>
      ) : data && data.totalElements === 0 ? (
        <div className="mt-10 border-t-2 border-primary pt-8">
          <div className="grid size-12 place-items-center rounded-md bg-mist text-primary">
            <FileAudio className="size-6" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-h2 font-semibold text-ink">No notes yet</h2>
          <p className="mt-3 max-w-prose text-body text-ink">
            Upload a recording and its transcript and structured notes will appear here.
          </p>
          <Button href="/dashboard/upload" className="mt-6">
            Upload a recording
          </Button>
        </div>
      ) : queryText && visible.length === 0 ? (
        <div className="mt-10 border-t-2 border-primary pt-8">
          <h2 className="font-display text-h2 font-semibold text-ink">No recordings match that search</h2>
          <p className="mt-3 text-body text-ink">
            Search covers titles and file names on this page. Clear the search to see every recording.
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-block font-display text-body font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Clear search
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-6 divide-y divide-line rounded-lg border border-line bg-white px-5">
            {visible.map((note) => (
              <NoteRow key={note.id} note={note} />
            ))}
          </ul>

          {data && data.totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between gap-4">
              <Button
                variant="secondary"
                disabled={data.first || notesQuery.isFetching}
                onClick={() => setPage((current) => Math.max(0, current - 1))}
              >
                Previous
              </Button>
              <p className="text-small text-muted">
                Page {data.number + 1} of {data.totalPages} · {data.totalElements} notes
              </p>
              <Button
                variant="secondary"
                disabled={data.last || notesQuery.isFetching}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const searchKey = searchParams.get('q') ?? '';
  return (
    <Suspense fallback={<NotesSkeleton />}>
      <DashboardContent key={searchKey} />
    </Suspense>
  );
}
