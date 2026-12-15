'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, LoaderCircle } from 'lucide-react';
import { register as registerAccount } from '@/lib/api/auth';
import { handleApiError } from '@/lib/form-errors';
import { registrationSchema, type RegistrationFormValues } from '@/lib/validation/auth';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export default function RegisterPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    mode: 'onBlur',
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      const message = await registerAccount(values);
      setSuccessMessage(message);
    } catch (error) {
      setServerError(handleApiError(error, setError));
    }
  });

  if (successMessage) {
    return (
      <>
        <div className="grid size-12 place-items-center rounded-md bg-mist text-primary">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-display text-h1 font-semibold text-ink">Check your email</h1>
        <p className="mt-3 text-body text-muted">{successMessage}</p>
        <p className="mt-3 text-body text-muted">
          Open the verification link in that email to finish creating your account, then
          sign in.
        </p>
        <div className="mt-8">
          <Button href="/login">Sign in</Button>
        </div>
      </>
    );
  }

  return (
    <>
      <h1 className="font-display text-h1 font-semibold text-ink">Create account</h1>
      <p className="mt-3 text-body text-muted">
        v2data is free while in beta. We will email you a verification link before your
        first sign in.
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
        <Field id="name" label="Name" required error={errors.name?.message}>
          <Input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-describedby={errors.name ? 'name-error' : undefined}
            invalid={Boolean(errors.name)}
            {...register('name')}
          />
        </Field>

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

        <Field
          id="password"
          label="Password"
          required
          hint="Between 6 and 20 characters."
          error={errors.password?.message}
        >
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            aria-describedby={
              errors.password ? 'password-error' : 'password-hint'
            }
            invalid={Boolean(errors.password)}
            {...register('password')}
          />
        </Field>

        <Button type="submit" className="w-full" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting && <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />}
          Create account
        </Button>
      </form>

      <p className="mt-8 text-small text-muted">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
