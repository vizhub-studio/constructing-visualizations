import { useMemo, useState, type ReactNode } from 'react';
import {
  InteractionContext,
  type InteractionContextValue,
} from './InteractionContext';
import { useEncodingState } from './useEncodingState';
import { useVoronoiToggle } from './useVoronoiToggle';
import type { TooltipState } from './Tooltip';

export function InteractionProvider({ children }: { children: ReactNode }) {
  const encoding = useEncodingState();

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
