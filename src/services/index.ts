export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type FetchJsonOptions = {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: unknown;
  signal?: AbortSignal;
};

/**
 * Thin fetch wrapper that JSON-serializes body and parses JSON responses.
 * Pass `fetch` from React Native or the browser when needed for polyfills.
 */
export async function fetchJson<T>(
  url: string,
  options: FetchJsonOptions = {},
  fetchImpl: typeof fetch = fetch,
): Promise<T> {
  const { method = 'GET', headers = {}, body, signal } = options;
  const res = await fetchImpl(url, {
    method,
    signal,
    headers: {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
  }

  return (await res.json()) as T;
}
