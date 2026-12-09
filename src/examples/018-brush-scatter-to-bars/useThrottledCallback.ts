import { useCallback, useEffect, useRef } from 'react';
import { useLatest } from './useLatest';

// A throttle with leading and trailing edges: the callback runs at once, then
// at most once every `interval` ms while calls keep arriving, and once more
// after the last call so the final value is never dropped. That suits
// brushing: the first response is instant, a drag's work is capped, and the
// committed selection is exact. (A debounce would freeze the bars mid-drag.)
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
    },
    [],
  );

  return useCallback(
    (...args: Args) => {
      const elapsed = Date.now() - lastRunRef.current;
      // Leading edge: nothing has run recently, so respond right away.
      if (elapsed >= interval) {
        lastRunRef.current = Date.now();
        callbackRef.current(...args);
        return;
      }
      // Too soon: remember the newest arguments and make sure a single
      // trailing call is scheduled to deliver them.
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
