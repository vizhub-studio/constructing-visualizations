import { createContext, useContext } from 'react';
import type { NumericColumn } from './columns';
import type { TooltipState } from './Tooltip';

export interface InteractionContextValue {
  xKey: string;
  setXKey: (key: string) => void;
  yKey: string;
  setYKey: (key: string) => void;
  xColumn: NumericColumn;
  yColumn: NumericColumn;
  hoveredSpecies: string | null;
  setHoveredSpecies: (species: string | null) => void;
  tooltip: TooltipState | null;
  setTooltip: (tooltip: TooltipState | null) => void;
  hoveredIndex: number | null;
  showVoronoi: boolean;
}

export const InteractionContext = createContext<InteractionContextValue | null>(
  null,
);

export function useInteraction(): InteractionContextValue {
  const value = useContext(InteractionContext);
  if (!value) {
    throw new Error(
      'useInteraction must be used within an InteractionProvider',
    );
  }
  return value;
}
