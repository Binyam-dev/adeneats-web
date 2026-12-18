/**
 * fetch wrapper that aborts after `ms` so a slow upstream (Supabase, etc.)
 * can never hang a server render. Respects a caller-supplied signal too.
 */
export const DEFAULT_FETCH_TIMEOUT_MS = 8000;

export function fetchWithTimeout(
  ms: number = DEFAULT_FETCH_TIMEOUT_MS,
  baseFetch: typeof fetch = fetch,
): typeof fetch {
  return (input, init) => {
    const timeout = AbortSignal.timeout(ms);
    const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
    return baseFetch(input, { ...init, signal });
  };
}
