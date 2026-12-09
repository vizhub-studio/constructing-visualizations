import { useEffect, useRef } from 'react';

// A ref that always holds the latest value, so a stable callback can call the
// newest version of a function the caller passes inline.
export function useLatest<T>(value: T) {
  const ref = useRef(value);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref;
}
