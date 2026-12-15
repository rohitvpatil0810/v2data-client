'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, LoaderCircle, XCircle } from 'lucide-react';
import { verifyEmail } from '@/lib/api/auth';
import { ApiError } from '@/lib/api/client';
import { Button } from '@/components/ui/button';

type VerifyState =
  | { status: 'verifying' }
  | { status: 'verified'; message: string }
  | { status: 'failed'; message: string };

let verifyInFlight: Promise<string> | null = null;
let verifiedToken: string | null = null;

function VerifyContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [state, setState] = useState<VerifyState>(() => {
    if (!token) {
      return {
        status: 'failed',
        message: 'This verification link is missing its token. Register again to receive a new email.',
      };
    }
    if (verifiedToken === token) {
      return { status: 'verified', message: 'Email verified successfully' };
    }
    return { status: 'verifying' };
  });

  useEffect(() => {
    if (!token || verifiedToken === token) return;
    verifyInFlight ??= verifyEmail(token);
    verifyInFlight
      .then((message) => {
        verifiedToken = token;
        setState({ status: 'verified', message });
      })
      .catch((error: unknown) => {
        verifyInFlight = null;
        setState({
          status: 'failed',
          message:
            error instanceof ApiError
              ? error.message
              : 'Email verification failed. Register again to receive a new email.',
        });
      });
  }, [token]);

  if (state.status === 'verifying') {
    return (
      <>
        <LoaderCircle className="size-8 text-primary motion-safe:animate-spin" aria-hidden="true" />
        <h1 className="mt-6 font-display text-h1 font-semibold text-ink">Verifying your email</h1>
        <p className="mt-3 text-body text-muted">One moment while we confirm your address.</p>
      </>
    );
  }

  if (state.status === 'verified') {
    return (
      <>
        <div className="grid size-12 place-items-center rounded-md bg-mist text-primary">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-display text-h1 font-semibold text-ink">Email verified</h1>
        <p className="mt-3 text-body text-muted">{state.message}. You can now sign in.</p>
        <div className="mt-8">
          <Button href="/login">Sign in</Button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="grid size-12 place-items-center rounded-md bg-mist text-ink">
        <XCircle className="size-6" aria-hidden="true" />
      </div>
      <h1 className="mt-6 font-display text-h1 font-semibold text-ink">Verification failed</h1>
      <p className="mt-3 text-body text-muted">{state.message}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button href="/register">Create account</Button>
        <Button href="/login" variant="secondary">
          Sign in
        </Button>
      </div>
    </>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <>
          <LoaderCircle className="size-8 text-primary motion-safe:animate-spin" aria-hidden="true" />
          <h1 className="mt-6 font-display text-h1 font-semibold text-ink">Verifying your email</h1>
          <p className="mt-3 text-body text-muted">One moment while we confirm your address.</p>
        </>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
