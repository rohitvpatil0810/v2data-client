import { z } from 'zod';

/** Messages mirror the Bean Validation constraints on the backend DTOs. */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'Email cannot be blank' })
    .email({ message: 'Email should be valid' }),
  password: z.string().min(1, { message: 'Password cannot be blank' }),
});

export const registrationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: 'Name must be between 2 and 50 characters' })
    .max(50, { message: 'Name must be between 2 and 50 characters' }),
  email: z.string().min(1, { message: 'Email cannot be empty' }).email({ message: 'Email should be valid' }),
});

export const setPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, { message: 'Password must be between 6 and 20 characters' })
      .max(20, { message: 'Password must be between 6 and 20 characters' }),
    confirmPassword: z.string().min(1, { message: 'Confirm your password' }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'Email cannot be blank' })
    .email({ message: 'Email should be valid' }),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegistrationFormValues = z.infer<typeof registrationSchema>;
export type SetPasswordFormValues = z.infer<typeof setPasswordSchema>;
