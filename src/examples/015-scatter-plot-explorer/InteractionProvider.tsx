import { useMemo, useState, type ReactNode } from 'react';
import {
  InteractionContext,
  type InteractionContextValue,
} from './InteractionContext';
import { useEncodingState } from './useEncodingState';
import { useVoronoiToggle } from './useVoronoiToggle';
import type { TooltipState } from './Tooltip';

export function InteractionProvider({ children }: { children: ReactNode }) {
  // The two menus drive which columns are mapped to the x and y axes.
  const encoding = useEncodingState();

  // Hover state: a species highlighted in the legend, and the mark under the
  // cursor (which also carries the tooltip's anchor point).
  const [hoveredSpecies, setHoveredSpecies] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const showVoronoi = useVoronoiToggle();

  const value = useMemo<InteractionContextValue>(
    () => ({
      ...encoding,
      hoveredSpecies,
      setHoveredSpecies,
      tooltip,
      setTooltip,
      hoveredIndex: tooltip?.index ?? null,
      showVoronoi,
    }),
    [encoding, hoveredSpecies, tooltip, showVoronoi],
  );

  return (
    <InteractionContext.Provider value={value}>
      {children}
    </InteractionContext.Provider>
  );
}
