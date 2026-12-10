import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

export interface TooltipState {
  x: number;
  y: number;
  index: number;
}

export interface TooltipProps {
  x: number;
  y: number;
  children: ReactNode;
}

export function Tooltip({ x, y, children }: TooltipProps) {
  return createPortal(
    <div
      role="tooltip"
      style={{ left: x, top: y }}
      className="pointer-events-none fixed z-50 -translate-x-1/2
        -translate-y-[calc(100%+8px)] rounded-md border border-gray-200
        bg-white px-3 py-2 text-sm shadow-lg"
    >
      {children}
    </div>,
    document.body,
  );
}
