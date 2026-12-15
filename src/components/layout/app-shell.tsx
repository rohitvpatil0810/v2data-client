'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LoaderCircle, LogOut, Menu, NotebookText, Search, Upload, X } from 'lucide-react';
import { useAuth } from '@/lib/auth/auth-provider';
import { Logo } from '@/components/ui/logo';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Notes', icon: NotebookText },
  { href: '/dashboard/upload', label: 'Upload recording', icon: Upload },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === '/dashboard') return pathname === '/dashboard' || pathname.startsWith('/dashboard/notes/');
  return pathname === href;
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex min-h-12 items-center gap-3 rounded-md px-3 font-display text-body font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              active ? 'bg-mist text-primary' : 'text-ink hover:bg-mist/60',
            )}
          >
            <item.icon className="size-5 shrink-0" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function SearchForm() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get('q') ?? '');

  if (pathname !== '/dashboard') return null;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = value.trim();
    router.replace(query ? `/dashboard?q=${encodeURIComponent(query)}` : '/dashboard');
  };

  return (
    <form onSubmit={onSubmit} role="search" className="relative w-72">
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
        className="pl-9"
      />
    </form>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { isReady, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isReady, isAuthenticated, router]);

  if (!isReady || !isAuthenticated) {
    return (
      <div className="flex flex-1 items-center justify-center py-24" aria-busy="true">
        <LoaderCircle className="size-8 text-primary motion-safe:animate-spin" aria-hidden="true" />
        <span className="sr-only">Loading your workspace</span>
      </div>
    );
  }

  const onSignOut = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="sticky top-0 hidden w-64 shrink-0 flex-col border-r border-line bg-white lg:flex lg:h-screen">
        <div className="flex h-[72px] items-center border-b border-line px-5">
          <Link href="/dashboard" aria-label="v2data notes">
            <Logo />
          </Link>
        </div>
        <nav aria-label="Workspace" className="flex-1 space-y-1 p-3">
          <NavLinks />
        </nav>
        <div className="border-t border-line p-3">
          <button
            type="button"
            onClick={onSignOut}
            className="flex min-h-12 w-full items-center gap-3 rounded-md px-3 font-display text-body font-medium text-ink hover:bg-mist/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <LogOut className="size-5 shrink-0" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-line bg-white lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <Link href="/dashboard" aria-label="v2data notes">
              <Logo />
            </Link>
            <button
              type="button"
              className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              aria-expanded={menuOpen}
              aria-controls="workspace-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
          {menuOpen && (
            <nav id="workspace-menu" aria-label="Workspace" className="border-t border-line p-3">
              <div className="space-y-1">
                <NavLinks onNavigate={() => setMenuOpen(false)} />
                <button
                  type="button"
                  onClick={onSignOut}
                  className="flex min-h-12 w-full items-center gap-3 rounded-md px-3 font-display text-body font-medium text-ink hover:bg-mist/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <LogOut className="size-5 shrink-0" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            </nav>
          )}
        </header>

        <header className="sticky top-0 z-40 hidden h-[72px] items-center justify-end border-b border-line bg-paper px-6 lg:flex">
          <SearchForm />
        </header>

        <main id="main-content" className="container-site w-full flex-1 py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
