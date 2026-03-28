/**
 * Returns trimmed string or undefined if empty after trim.
 */
export function nonEmptyString(value: string | undefined | null): string | undefined {
  if (value == null) return undefined;
  const t = value.trim();
  return t.length > 0 ? t : undefined;
}

/**
 * Safe JSON parse — returns undefined on failure.
 */
export function parseJson<T>(raw: string): T | undefined {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return undefined;
  }
}
