import { useMemo, type RefObject } from 'react';

export function pointRect(left: number, top: number) {
  return {
    x: left,
    y: top,
    left,
    top,
    right: left,
    bottom: top,
    width: 0,
    height: 0,
  };
}

export function useVirtualReference(
  anchorRef: RefObject<HTMLElement | null>,
  x: number,
  y: number,
) {
  return useMemo(
    () => ({
      get contextElement() {
        return anchorRef.current ?? undefined;
      },
      getBoundingClientRect() {
        const rect = anchorRef.current?.getBoundingClientRect();
        return pointRect((rect?.left ?? 0) + x, (rect?.top ?? 0) + y);
      },
    }),
    [anchorRef, x, y],
  );
}
