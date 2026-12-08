import { useMemo, type RefObject } from 'react';

// A zero-size rectangle at a point, in the shape getBoundingClientRect returns.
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

// Floating UI positions against a "virtual element" (any object with a
// getBoundingClientRect method) instead of a real DOM node. Our anchor is a
// single point, so we expose a zero-size rectangle at that point. The point
// arrives in visualization-local coordinates, so we add the container's
// viewport offset to get the viewport coordinates that `fixed` expects.
export function useVirtualReference(
  anchorRef: RefObject<HTMLElement | null>,
  x: number,
  y: number,
) {
  return useMemo(
    () => ({
      // Lets autoUpdate follow the container when the page scrolls. A
      // getter, so the ref is read when Floating UI asks, not during render.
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
