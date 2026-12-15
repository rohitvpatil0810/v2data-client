import { VerifyEmail } from '@/components/auth/verify-email';

/**
 * Alias for verification links generated before the backend link path was
 * corrected to /verify. New emails link to /verify; this route keeps
 * already-sent /auth/verify links working within their token lifetime.
 */
export default function AuthVerifyPage() {
  return <VerifyEmail />;
}
