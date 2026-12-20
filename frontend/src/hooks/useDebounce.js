import { useEffect, useState } from "react";

/**
 * Returns a value that only updates after the user stops changing it.
 * @template T
 * @param {T} value - The fast-changing value (e.g. text in a search box).
 * @param {number} [delay=400] - Milliseconds to wait before updating.
 * @returns {T} The debounced value.
 */
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}