import { useEffect, useState } from "react";

/**
 * Debounces `value`, only updating the returned value after `delay` ms of no
 * changes. `minLength` (for strings) skips debouncing/returns "" below that
 * length, so a single keystroke doesn't fire a search request.
 */
export default function useDebounce<T>(
  value: T,
  delay = 400,
  minLength = 0,
): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    if (typeof value === "string" && value.length < minLength) {
      setDebounced("" as unknown as T);
      return;
    }
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay, minLength]);

  return debounced;
}
