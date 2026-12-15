import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/logo';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-line">
        <div className="container-site flex h-16 items-center md:h-[72px]">
          <Link href="/" aria-label="v2data home">
            <Logo />
          </Link>
        </div>
      </header>
      <main id="main-content" className="container-site flex flex-1 items-start justify-center py-16 md:py-24">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
