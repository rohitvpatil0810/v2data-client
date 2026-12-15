import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { BACKEND_REPO_URL } from '@/lib/site';

const productLinks = [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'How it works', href: '/#how-it-works' },
] as const;

const accountLinks = [
  { label: 'Sign in', href: '/login' },
  { label: 'Create account', href: '/register' },
] as const;

export function Footer() {
  return (
    <footer className="bg-primary-deep text-paper">
      <div className="container-site py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="onDark" />
            <p className="mt-4 max-w-xs text-small text-paper/80">
              v2data transcribes audio recordings and structures the result into notes you
              can read and search.
            </p>
          </div>

          <nav aria-label="Product">
            <h2 className="font-display text-small font-semibold">
              Product
            </h2>
            <ul className="mt-4 space-y-2">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-small underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <h2 className="font-display text-small font-semibold">
              Account
            </h2>
            <ul className="mt-4 space-y-2">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-small underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Project">
            <h2 className="font-display text-small font-semibold">
              Project
            </h2>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={BACKEND_REPO_URL}
                  className="text-small underline-offset-4 hover:underline"
                >
                  Backend on GitHub
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 pt-6">
          <p className="text-small text-paper/70">Copyright v2data. All rights reserved.</p>
          <p className="text-small text-paper/70">Free while v2data is in beta.</p>
        </div>
      </div>
    </footer>
  );
}
