/** Map axios-style rejection (`{ error: string }`) or `Error` to a user-visible string. */
export function getBrokerageComparisonErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'error' in error) {
    const e = error as { error?: string };
    if (typeof e.error === 'string' && e.error.trim()) {
      return e.error;
    }
  }
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }
  return 'Could not load comparison. Try again.';
}
