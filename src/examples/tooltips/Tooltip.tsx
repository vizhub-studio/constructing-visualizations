import type { ReactNode, RefObject } from 'react';
import { createPortal } from 'react-dom';
import { autoUpdate, flip, offset, shift } from '@floating-ui/react-dom';
import { useFloating } from '@floating-ui/react-dom';
import { useVirtualReference } from './useVirtualReference';

export interface TooltipProps {
  anchorRef: RefObject<HTMLElement | null>;
  x: number;
  y: number;
  children: ReactNode;
}

export function Tooltip({ anchorRef, x, y, children }: TooltipProps) {
  const reference = useVirtualReference(anchorRef, x, y);
  const {
    refs: { setFloating },
    floatingStyles,
  } = useFloating({
    strategy: 'fixed',
    whileElementsMounted: autoUpdate,
    placement: 'top',
    middleware: [offset(8), flip(), shift({ padding: 8 })],
    elements: { reference },
  });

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
