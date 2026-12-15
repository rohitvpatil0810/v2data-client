'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, LoaderCircle, XCircle } from 'lucide-react';
import { setPasswordAfterReset, validateResetToken } from '@/lib/api/auth';
import { ApiError } from '@/lib/api/client';
import { handleApiError } from '@/lib/form-errors';
import { setPasswordSchema, type SetPasswordFormValues } from '@/lib/validation/auth';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { PasswordInput } from '@/components/ui/password-input';

type ResetState =
  | { status: 'verifying' }
  | { status: 'setPassword' }
  | { status: 'resetDone'; message: string }
  | { status: 'failed'; message: string };

let validateInFlight: Promise<string> | null = null;
let peekValidatedToken: string | null = null;

function VerifyingState() {
  return (
    <>
      <LoaderCircle className="size-8 text-primary motion-safe:animate-spin" aria-hidden="true" />
      <h1 className="mt-6 font-display text-h1 font-semibold text-ink">Checking your reset link</h1>
      <p className="mt-3 text-body text-muted">One moment while we confirm this link is still valid.</p>
    </>
  );
}

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [state, setState] = useState<ResetState>(() => {
    if (!token) {
      return {
        status: 'failed',
        message: 'This password reset link is missing its token. Request a new reset email to continue.',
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
    validateInFlight ??= validateResetToken(token);
    validateInFlight
      .then(() => {
        peekValidatedToken = token;
        setState({ status: 'setPassword' });
      })
      .catch((error: unknown) => {
        validateInFlight = null;
        setState({
          status: 'failed',
          message:
            error instanceof ApiError
              ? error.message
              : 'This password reset link could not be verified. Request a new reset email to continue.',
        });
      });
  }, [token]);

  const onSetPassword = handleSubmit(async (values) => {
    if (!token) return;
    setServerError(null);
    try {
      const message = await setPasswordAfterReset(token, values.password);
      setState({ status: 'resetDone', message });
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
        <h1 className="font-display text-h1 font-semibold text-ink">Choose a new password</h1>
        <p className="mt-3 text-body text-muted">
          This link confirmed your email address. Choose a new password for your account.
          You will be signed out everywhere else.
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
            label="New password"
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
            label="Confirm new password"
            required
            error={errors.confirmPassword?.message}
          >
            <PasswordInput
              id="confirmPassword"
              toggleLabel="confirm new password"
              autoComplete="new-password"
              aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
              invalid={Boolean(errors.confirmPassword)}
              {...register('confirmPassword')}
            />
          </Field>

          <Button type="submit" className="w-full" disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting && <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />}
            Reset password
          </Button>
        </form>
      </>
    );
  }

  if (state.status === 'resetDone') {
    return (
      <>
        <div className="grid size-12 place-items-center rounded-md bg-mist text-primary">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-display text-h1 font-semibold text-ink">Password reset</h1>
        <p className="mt-3 text-body text-muted">
          {state.message}. You can now sign in with your new password.
        </p>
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
      <h1 className="mt-6 font-display text-h1 font-semibold text-ink">This link cannot be used</h1>
      <p className="mt-3 text-body text-muted">{state.message}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button href="/forgot-password">Request a new link</Button>
        <Button href="/login" variant="secondary">
          Sign in
        </Button>
      </div>
    </>
  );
}

export function ResetPasswordForm() {
  return (
    <Suspense fallback={<VerifyingState />}>
      <ResetPasswordContent />
    </Suspense>
  );
}
