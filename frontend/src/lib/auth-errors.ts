import { isAuthApiError, type AuthError } from '@supabase/supabase-js'

export type SignInFailure = 'invalid_credentials' | 'email_not_confirmed' | 'rate_limited' | 'unavailable'

/**
 * Classify a failed signInWithPassword.
 *
 * Only a definite answer from the auth server may tell someone their password is
 * wrong. A network failure, an outage or an unreadable response means the
 * credentials were never checked, and saying otherwise sends a real customer
 * off to reset a password that was correct.
 *
 * Verified against @supabase/supabase-js 2.99.2:
 *   unreachable host      AuthRetryableFetchError  status 0
 *   503 / 502 / 504       AuthRetryableFetchError  status 5xx
 *   500 with JSON body    AuthApiError             status 500
 *   non-JSON response     AuthUnknownError         no status
 *   wrong password        AuthApiError 400         code invalid_credentials
 *   unconfirmed email     AuthApiError 400         code email_not_confirmed
 *   rate limited          AuthApiError 429         code over_request_rate_limit
 */
export function classifySignInError(error: AuthError): SignInFailure {
  if (isAuthApiError(error)) {
    if (error.code === 'invalid_credentials') return 'invalid_credentials'
    if (error.code === 'email_not_confirmed') return 'email_not_confirmed'
    if (error.status === 429 || error.code === 'over_request_rate_limit') return 'rate_limited'
    // Older auth servers answer bad credentials with a bare 400 and no code.
    if (error.status === 400 && !error.code && /invalid login credentials/i.test(error.message)) {
      return 'invalid_credentials'
    }
  }
  return 'unavailable'
}

export const SIGN_IN_MESSAGES: Record<SignInFailure, string> = {
  invalid_credentials: 'Invalid email or password. Please try again.',
  email_not_confirmed:
    'Please verify your email address before signing in. Check your inbox for a confirmation link.',
  rate_limited: 'Too many sign-in attempts. Please wait a minute and try again.',
  unavailable:
    "We couldn't reach our sign-in service, so your email and password were not checked. Please try again in a few minutes.",
}
