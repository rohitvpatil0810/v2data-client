'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, LoaderCircle, XCircle } from 'lucide-react';
import { setPasswordAfterVerification, verifyEmail } from '@/lib/api/auth';
import { ApiError } from '@/lib/api/client';
import { handleApiError } from '@/lib/form-errors';
import { setPasswordSchema, type SetPasswordFormValues } from '@/lib/validation/auth';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { PasswordInput } from '@/components/ui/password-input';

type VerifyState =
  | { status: 'verifying' }
  | { status: 'setPassword' }
  | { status: 'verified'; message: string }
  | { status: 'failed'; message: string };

let verifyInFlight: Promise<string> | null = null;
let peekValidatedToken: string | null = null;

function VerifyingState() {
  return (
    <>
      <LoaderCircle className="size-8 text-primary motion-safe:animate-spin" aria-hidden="true" />
      <h1 className="mt-6 font-display text-h1 font-semibold text-ink">Verifying your email</h1>
      <p className="mt-3 text-body text-muted">One moment while we confirm your address.</p>
    </>
  );
}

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
    if (peekValidatedToken === token) {
      return { status: 'setPassword' };
    }
    return { status: 'verifying' };
  });

  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SetPasswordFormValues>({
    resolver: zodResolver(setPasswordSchema),
  });

  useEffect(() => {
    if (!token || peekValidatedToken === token) return;
    verifyInFlight ??= verifyEmail(token);
    verifyInFlight
      .then(() => {
        peekValidatedToken = token;
        setState({ status: 'setPassword' });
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

  const onSetPassword = handleSubmit(async (values) => {
    if (!token) return;
    setServerError(null);
    try {
      const message = await setPasswordAfterVerification(token, values.password);
      setState({ status: 'verified', message });
    } catch (error) {
      const message = handleApiError(error, setError);
      if (error instanceof ApiError && error.fieldErrors) {
        setServerError(message);
      } else {
        setState({ status: 'failed', message });
      }
    }
  });

  if (state.status === 'verifying') {
    return <VerifyingState />;
  }

  if (state.status === 'setPassword') {
    return (
      <>
        <h1 className="font-display text-h1 font-semibold text-ink">Set your password</h1>
        <p className="mt-3 text-body text-muted">
          This link confirmed your email address. Choose the password for your account to
          finish verifying.
        </p>

        {serverError && (
          <p
            role="alert"
            className="mt-6 rounded-md border border-line-strong bg-white px-4 py-3 text-small font-medium text-ink"
          >
            {serverError}
          </p>
        )}

        <form onSubmit={onSetPassword} noValidate className="mt-8 space-y-5">
          <Field
            id="password"
            label="Password"
            required
            hint="Between 6 and 20 characters."
            error={errors.password?.message}
          >
            <PasswordInput
              id="password"
              autoComplete="new-password"
              aria-describedby={errors.password ? 'password-error' : 'password-hint'}
              invalid={Boolean(errors.password)}
              {...register('password')}
            />
          </Field>

          <Field
            id="confirmPassword"
            label="Confirm password"
            required
            error={errors.confirmPassword?.message}
          >
            <PasswordInput
              id="confirmPassword"
              toggleLabel="confirm password"
              autoComplete="new-password"
              aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
              invalid={Boolean(errors.confirmPassword)}
              {...register('confirmPassword')}
            />
          </Field>

          <Button type="submit" className="w-full" disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting && <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />}
            Set password
          </Button>
        </form>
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

/**
 * Shared by /verify (canonical) and /auth/verify (alias kept for email links
 * generated before the backend link path was corrected to /verify).
 */
export function VerifyEmail() {
  return (
    <Suspense fallback={<VerifyingState />}>
      <VerifyContent />
    </Suspense>
  );
}
