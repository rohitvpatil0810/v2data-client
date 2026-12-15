'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle } from 'lucide-react';
import { login } from '@/lib/api/auth';
import { useAuth } from '@/lib/auth/auth-provider';
import { handleApiError } from '@/lib/form-errors';
import { loginSchema, type LoginFormValues } from '@/lib/validation/auth';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';

export default function LoginPage() {
  const router = useRouter();
  const { login: storeTokens } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      const tokens = await login(values);
      storeTokens(tokens.accessToken, tokens.refreshToken);
      router.push('/dashboard');
    } catch (error) {
      setServerError(handleApiError(error, setError));
    }
  });

  return (
    <>
      <h1 className="font-display text-h1 font-semibold text-ink">Sign in</h1>
      <p className="mt-3 text-body text-muted">
        Use the email address and password you verified when you created your account.
      </p>

      {serverError && (
        <p
          role="alert"
          className="mt-6 rounded-md border border-line-strong bg-white px-4 py-3 text-small font-medium text-ink"
        >
          {serverError}
        </p>
      )}

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
        <Field id="email" label="Email" required error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-describedby={errors.email ? 'email-error' : undefined}
            invalid={Boolean(errors.email)}
            {...register('email')}
          />
        </Field>

        <Field id="password" label="Password" required error={errors.password?.message}>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            aria-describedby={errors.password ? 'password-error' : undefined}
            invalid={Boolean(errors.password)}
            {...register('password')}
          />
        </Field>

        <p className="text-right text-small">
          <Link
            href="/forgot-password"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </p>

        <Button type="submit" className="w-full" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting && <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />}
          Sign in
        </Button>
      </form>

      <p className="mt-8 text-small text-muted">
        New to v2data?{' '}
        <Link href="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
