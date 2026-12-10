import type { ScaleOrdinal } from 'd3-scale';
import { useDimensions } from './useDimensions';
import { useScatterView } from './useScatterView';
import { Marks } from './Marks';
import { ScatterAxes } from './ScatterAxes';
import { Labels } from './Labels';
import { scatterTitle } from './config';
import type { NumericColumn } from './columns';
import type { PenguinRow } from './usePenguinsDataset';

interface Props {
  data: PenguinRow[] | null;
  colorScale: ScaleOrdinal<string, string> | null;
  xColumn: NumericColumn;
  yColumn: NumericColumn;
  hoveredSpecies: string | null;
}

// One of the two coordinated views. Its color and its hover state both come
// from the parent, which is what links it to the bar chart.
export function ScatterPlot(props: Props) {
  const { data, colorScale, hoveredSpecies, ...columns } = props;
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;
  const view = useScatterView({ data, ...dimensions, ...columns });
  const { filteredData, scales, ariaLabel, text, values } = view;
  const marks = { ...values, hoveredSpecies };

  return (
    <div ref={divRef} className="relative flex-1 min-w-0 min-h-0">
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label={ariaLabel}
      >
        {filteredData && scales && colorScale && width > 0 && height > 0 && (
          <>
            <Marks
              data={filteredData}
              {...scales}
              colorScale={colorScale}
              {...marks}
            />
            <ScatterAxes scales={scales} height={height} />
            <Labels {...dimensions} title={scatterTitle} {...text} />
          </>
        )}
      </svg>
    </div>
  );
}
