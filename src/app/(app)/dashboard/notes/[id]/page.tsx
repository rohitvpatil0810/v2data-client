import { Suspense } from 'react';
import type { Metadata } from 'next';
import { NoteDetail } from '@/components/notes/note-detail';

export const metadata: Metadata = {
  title: 'Note',
  robots: { index: false, follow: false },
};

function NoteDetailFallback() {
  return (
    <div aria-busy="true">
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

export default function NoteDetailPage() {
  return (
    <Suspense fallback={<NoteDetailFallback />}>
      <NoteDetail />
    </Suspense>
  );
}
