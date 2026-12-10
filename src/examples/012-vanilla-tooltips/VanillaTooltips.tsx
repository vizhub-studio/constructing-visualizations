import { useState } from 'react';
import { useDimensions } from './useDimensions';
import { usePenguinScatter } from './usePenguinScatter';
import { useVoronoiToggle } from './useVoronoiToggle';
import { DataStatus } from './DataStatus';
import { ScatterLayers } from './ScatterLayers';
import { VoronoiOverlay } from './VoronoiOverlay';
import { Tooltip, type TooltipState } from './Tooltip';
import { PenguinTooltipContent } from './PenguinTooltipContent';

export function VanillaTooltips() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error, filteredData, scales } = usePenguinScatter(dimensions);
  const showVoronoi = useVoronoiToggle();
  // The single piece of interaction state. D3 fills in the viewport
  // coordinates of the hovered mark; React just renders a tooltip there.
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const hoveredIndex = tooltip?.index ?? null;
  const hoveredRow =
    hoveredIndex === null ? null : filteredData?.[hoveredIndex];

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      {dimensions && (
        <ScatterLayers
          data={filteredData}
          scales={scales}
          {...dimensions}
          hoveredIndex={hoveredIndex}
        >
          <VoronoiOverlay
            data={filteredData}
            scales={scales}
            {...dimensions}
            setTooltip={setTooltip}
            showVoronoi={showVoronoi}
          />
        </ScatterLayers>
      )}
      {tooltip && hoveredRow && (
        <Tooltip x={tooltip.x} y={tooltip.y}>
          <PenguinTooltipContent row={hoveredRow} />
        </Tooltip>
      )}
    </div>
  );
}
