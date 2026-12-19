import { useCallback, useEffect, useRef, useState } from "react";

const isAbort = (err) =>
  err?.name === "CanceledError" ||
  err?.name === "AbortError" ||
  err?.code === "ERR_CANCELED";

// Retry only network errors and 5xx server errors (not 404/400).
const shouldRetry = (err) => !err?.response || err.response.status >= 500;

/**
 * Fetches data with automatic abort (on unmount / dependency change) and retry.
 *
 * @param {(signal: AbortSignal) => Promise<any>} fetcher - Function that
 *   calls the API. Pass `signal` to axios: `api.get(url, { signal })`.
 * @param {Array} [deps=[]] - Re-run the fetch when these values change.
 * @param {Object} [options]
 * @param {number} [options.retries=2] - How many times to retry on failure.
 * @param {number} [options.retryDelay=1000] - Base delay between retries (ms).
 * @param {boolean} [options.enabled=true] - Set false to skip fetching.
 * @returns {{data: any, setData: Function, loading: boolean,
 *   error: Error|null, refetch: Function}}
 */
export default function useFetch(fetcher, deps = [], options = {}) {
  const { retries = 2, retryDelay = 1000, enabled = true } = options;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Always call the latest fetcher without re-triggering the effect.
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    let cancelled = false;
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function run() {
      setLoading(true);
      setError(null);

      for (let attempt = 0; attempt <= retries; attempt++) {
        try {
          const result = await fetcherRef.current(controller.signal);
          if (!cancelled) {
            setData(result);
            setLoading(false);
          }
          return;
        } catch (err) {
          if (cancelled || isAbort(err)) return;
          if (attempt === retries || !shouldRetry(err)) {
            setError(err);
            setLoading(false);
            return;
          }
          await sleep(retryDelay * (attempt + 1));
        }
      }
    }

    run();

    return () => {
      cancelled = true;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey, enabled, retries, retryDelay]);

  return { data, setData, loading, error, refetch };
}