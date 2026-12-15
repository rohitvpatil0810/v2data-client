import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Suspense } from 'react';
import { AppShell } from '@/components/layout/app-shell';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * SearchForm reads useSearchParams, so the shell sits inside a Suspense
 * boundary to keep dashboard routes prerenderable.
 */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="container-site py-10" aria-busy="true">
          <div className="h-9 w-40 rounded-md bg-mist motion-safe:animate-pulse" />
        </div>
      }
    >
      <AppShell>{children}</AppShell>
    </Suspense>
  );
}
