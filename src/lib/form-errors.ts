import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { ApiError } from '@/lib/api/client';

/**
 * Maps a backend field-error map (validation envelope `error` object) onto
 * React Hook Form fields where the field exists, and returns the summary
 * message for the form-level alert region.
 */
export function handleApiError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
): string {
  if (error instanceof ApiError) {
    if (error.fieldErrors) {
      for (const [field, message] of Object.entries(error.fieldErrors)) {
        setError(field as Path<T>, { message });
      }
    }
    return error.message;
  }
  return 'Something went wrong. Please try again.';
}
