import { useState } from 'react';
import { useDimensions } from './useDimensions';
import { useColoredScatter } from './useColoredScatter';
import { legendPosition } from './legendPosition';
import { DataStatus } from './DataStatus';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { ColorLegend } from './ColorLegend';

const ariaLabel =
  'Scatter plot of Palmer Penguins bill length and bill depth, colored by ' +
  'species, with an interactive color legend';

export function InteractiveColorLegend() {
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;
  const { data, error, filteredData, scales, colorScale } =
    useColoredScatter(dimensions);
  const [hoveredSpecies, setHoveredSpecies] = useState<string | null>(null);
  const hover = { hoveredSpecies, setHoveredSpecies };

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="group"
        aria-label={ariaLabel}
      >
        {filteredData && scales && colorScale && width > 0 && height > 0 && (
          <>
            <Marks
              data={filteredData}
              scales={scales}
              colorScale={colorScale}
              {...hover}
            />
            <Axes scales={scales} height={height} />
            <Labels {...dimensions} />
            <ColorLegend
              colorScale={colorScale}
              {...legendPosition(colorScale, width, height)}
              {...hover}
            />
          </>
        )}
      </svg>
    </div>
  );
}
