import { useCallback, useEffect, useRef } from 'react';
import { useLatest } from './useLatest';

// Leading and trailing edges keep brushing responsive and final values exact.
export function useThrottledCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  interval: number,
): (...args: Args) => void {
  const callbackRef = useLatest(callback);
  const timeoutRef = useRef<number | null>(null);
  const lastRunRef = useRef(0);
  const pendingArgsRef = useRef<Args | null>(null);

  // Drop any pending trailing call when the component goes away.
  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
      pendingArgsRef.current = null;
    },
    [],
  );

  return useCallback(
    (...args: Args) => {
      const elapsed = Date.now() - lastRunRef.current;
      if (elapsed >= interval) {
        if (timeoutRef.current !== null)
          window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
        pendingArgsRef.current = null;
        lastRunRef.current = Date.now();
        callbackRef.current(...args);
        return;
      }
      // Keep only the newest trailing arguments.
      pendingArgsRef.current = args;
      if (timeoutRef.current !== null) return;
      timeoutRef.current = window.setTimeout(() => {
        timeoutRef.current = null;
        const pending = pendingArgsRef.current;
        pendingArgsRef.current = null;
        if (!pending) return;
        lastRunRef.current = Date.now();
        callbackRef.current(...pending);
      }, interval - elapsed);
    },
    [interval, callbackRef],
  );
}
