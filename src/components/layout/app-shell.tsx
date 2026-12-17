'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LoaderCircle, LogOut, Menu, Mic, NotebookText, Upload, X } from 'lucide-react';
import { useAuth } from '@/lib/auth/auth-provider';
import { Logo } from '@/components/ui/logo';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Notes', icon: NotebookText },
  { href: '/dashboard/record', label: 'Record live', icon: Mic },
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

function initialsFor(name: string, email: string): string {
  const source = name.trim() ? name.trim() : email;
  return source
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function AppShell({ children }: { children: ReactNode }) {
  const { isReady, isAuthenticated, user, isLoadingUser, logout } = useAuth();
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

  const signOutButton = (
    <button
      type="button"
      onClick={onSignOut}
      className="flex min-h-12 w-full items-center gap-3 rounded-md px-3 font-display text-body font-medium text-ink hover:bg-mist/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <LogOut className="size-5 shrink-0" aria-hidden="true" />
      Sign out
    </button>
  );

  const identityBlock = isLoadingUser ? (
    <div className="flex items-center gap-3 px-3 py-2" aria-busy="true">
      <span className="sr-only">Loading your profile</span>
      <div className="size-10 shrink-0 rounded-md bg-mist motion-safe:animate-pulse" aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-1.5" aria-hidden="true">
        <div className="h-3 w-2/3 rounded bg-mist motion-safe:animate-pulse" />
        <div className="h-3 w-full rounded bg-mist motion-safe:animate-pulse" />
      </div>
    </div>
  ) : user ? (
    <div className="flex items-center gap-3 px-3 py-2">
      <span
        className="grid size-10 shrink-0 place-items-center rounded-md bg-mist font-display text-small font-semibold text-primary"
        aria-hidden="true"
      >
        {initialsFor(user.name, user.email)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-small font-semibold text-ink">{user.name}</span>
        <span className="block truncate text-small text-muted">{user.email}</span>
      </span>
    </div>
  ) : null;

  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="sticky top-0 hidden w-64 shrink-0 flex-col border-r border-line bg-paper lg:flex lg:h-screen">
        <div className="flex h-[72px] items-center border-b border-line px-5">
          <Link href="/dashboard" aria-label="v2data notes">
            <Logo />
          </Link>
        </div>
        <nav aria-label="Workspace" className="flex-1 p-3">
          <p className="px-3 pt-2 pb-2 text-small font-semibold text-muted">Workspace</p>
          <div className="space-y-1">
            <NavLinks />
          </div>
        </nav>
        <div className="border-t border-line p-3">
          {identityBlock}
          {signOutButton}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-line bg-paper lg:hidden">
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
              <p className="px-3 pt-1 pb-2 text-small font-semibold text-muted">Workspace</p>
              <div className="space-y-1">
                <NavLinks onNavigate={() => setMenuOpen(false)} />
                {identityBlock}
                {signOutButton}
              </div>
            </nav>
          )}
        </header>

        <main id="main-content" className="min-w-0 flex-1">
          <div className="container-site py-8 md:py-10">{children}</div>
        </main>
      </div>
    </div>
  );
}
