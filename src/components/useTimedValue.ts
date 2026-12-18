import { useEffect, useRef, useState } from 'react';

export interface ValueTiming {
  /** Waits until the value has stopped changing for this many ms. */
  debounce?: number;
  /**
   * Passes the value on at most once per this many ms while it keeps
   * changing, and always passes the last one. Takes precedence over debounce.
   */
  throttle?: number;
}

/**
 * Returns `value`, delayed by a debounce or a throttle. With neither set (or
 * both 0) the value is returned as is, with no timer and no extra render.
 */
export function useTimedValue<T>(
  value: T,
  { debounce = 0, throttle = 0 }: ValueTiming = {},
): T {
  const [timed, setTimed] = useState(value);
  const lastRun = useRef(0);
  const delayed = throttle > 0 || debounce > 0;

  useEffect(() => {
    if (!delayed) return undefined;
    const wait =
      throttle > 0
        ? Math.max(0, throttle - (Date.now() - lastRun.current))
        : debounce;
    const id = window.setTimeout(() => {
      lastRun.current = Date.now();
      setTimed(value);
    }, wait);
    return () => window.clearTimeout(id);
  }, [value, debounce, throttle, delayed]);

  return delayed ? timed : value;
}

/** Row count from which filters are debounced when no timing is given. */
export const AUTO_FILTER_ROWS = 50_000;
/** Debounce used for filters on data sets of AUTO_FILTER_ROWS or more. */
export const AUTO_FILTER_DEBOUNCE = 150;

/**
 * Filter timing for a data set: the given debounce/throttle, or, when neither
 * is given, a short debounce on large data sets and none on small ones.
 */
export function filterTiming(
  rowCount: number,
  debounce: number | undefined,
  throttle: number | undefined,
): ValueTiming {
  if (debounce !== undefined || throttle !== undefined)
    return { debounce, throttle };
  return {
    debounce: rowCount >= AUTO_FILTER_ROWS ? AUTO_FILTER_DEBOUNCE : 0,
  };
}
