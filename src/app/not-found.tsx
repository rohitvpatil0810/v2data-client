import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/logo';

export default function NotFound() {
  return (
    <main id="main-content" className="container-site flex flex-1 items-center py-24">
      <div className="max-w-prose">
        <Logo />
        <p className="eyebrow mt-10">Page not found</p>
        <h1 className="mt-4 font-display text-h1 font-semibold text-ink">
          That page does not exist.
        </h1>
        <p className="mt-4 text-lead text-muted">
          The link may be outdated, or the address may have a typo.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/">Back to home</Button>
          <Button href="/features" variant="secondary">
            See features
          </Button>
        </div>
      </div>
    </main>
  );
}
