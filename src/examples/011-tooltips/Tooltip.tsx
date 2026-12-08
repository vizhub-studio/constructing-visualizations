import type { ReactNode, RefObject } from 'react';
import { createPortal } from 'react-dom';
import { autoUpdate, flip, offset, shift } from '@floating-ui/react-dom';
import { useFloating } from '@floating-ui/react-dom';
import { useVirtualReference } from './useVirtualReference';

export interface TooltipProps {
  // `x` and `y` are measured from this element's top-left corner.
  anchorRef: RefObject<HTMLElement | null>;
  x: number;
  y: number;
  children: ReactNode;
}

// A tooltip at a point in visualization-local coordinates. It converts the
// point to viewport coordinates, keeps the tooltip inside the viewport, and
// portals it to the body so ancestors cannot clip it.
export function Tooltip({ anchorRef, x, y, children }: TooltipProps) {
  const reference = useVirtualReference(anchorRef, x, y);
  const {
    refs: { setFloating },
    floatingStyles,
  } = useFloating({
    // Viewport coordinates, which is what the virtual reference produces.
    strategy: 'fixed',
    whileElementsMounted: autoUpdate,
    placement: 'top',
    // Leave an 8px gap, flip below the point when there is no room above,
    // and nudge the tooltip back inside the viewport near the edges.
    middleware: [offset(8), flip(), shift({ padding: 8 })],
    elements: { reference },
  });

  // `pointer-events: none` lets the Voronoi overlay keep receiving hover
  // events even when the tooltip visually covers it.
  return createPortal(
    <div
      ref={setFloating}
      style={floatingStyles}
      role="tooltip"
      className="pointer-events-none z-50 rounded-md border border-gray-200
        bg-white px-3 py-2 text-sm shadow-lg"
    >
      {children}
    </div>,
    document.body,
  );
}
