import { useCallback, useEffect, useRef } from 'react';
import { useLatest } from './useLatest';

export function useThrottledCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  interval: number,
): (...args: Args) => void {
  const callbackRef = useLatest(callback);
  const timeoutRef = useRef<number | null>(null);
  const lastRunRef = useRef(0);
  const pendingArgsRef = useRef<Args | null>(null);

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
