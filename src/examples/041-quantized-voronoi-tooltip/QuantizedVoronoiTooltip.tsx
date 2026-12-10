import { useState } from 'react';
import { useOverlayToggle } from './useOverlayToggle';
import { useActiveSeries } from './useActiveSeries';
import { CellSizeMenu } from './CellSizeMenu';
import { RatePanel } from './RatePanel';

export function QuantizedVoronoiTooltip() {
  const [cellSize, setCellSize] = useState(12);
  const showOverlay = useOverlayToggle();
  const { active, legend } = useActiveSeries();
  return (
    <main className="w-full h-full flex flex-col">
      <h1 className="text-center text-xl">US monthly interest rates (FRED)</h1>
      {legend}
      <CellSizeMenu cellSize={cellSize} onChange={setCellSize} />
      <RatePanel {...{ active, cellSize, showOverlay }} />
    </main>
  );
}
