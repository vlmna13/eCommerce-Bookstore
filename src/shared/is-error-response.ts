import { type ErrorResponse } from '@commercetools/platform-sdk';

export function isErrorResponse(
  error: unknown
): error is { body: ErrorResponse } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'body' in error &&
    typeof error.body === 'object' &&
    error.body !== null &&
    'errors' in error.body &&
    Array.isArray(error.body.errors)
  );
}
