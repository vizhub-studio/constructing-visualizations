import type { ScaleOrdinal } from 'd3-scale';
import { useDimensions } from './useDimensions';
import { useScatterView } from './useScatterView';
import { ScatterLayers } from './ScatterLayers';
import type { DomainRect } from './brushPredicate';
import type { NumericColumn } from './columns';
import type { PenguinRow } from './usePenguinsDataset';

interface Props {
  data: PenguinRow[] | null;
  colorScale: ScaleOrdinal<string, string> | null;
  xColumn: NumericColumn;
  yColumn: NumericColumn;
  hoveredSpecies: string | null;
  brushRange: DomainRect | null;
  onBrush: (rect: DomainRect | null) => void;
}

// The source view. Every mark stays on screen; the brush fades the marks
// outside the selection and reports the selected interval upward, where the
// parent turns it into the rows that feed the bar chart.
export function ScatterPlot(props: Props) {
  const { colorScale, brushRange, onBrush, ...rest } = props;
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;
  const view = useScatterView({ ...rest, ...dimensions, brushRange });
  const { filteredData, scales, ariaLabel, text, marks } = view;

  return (
    <div ref={divRef} className="relative flex-1 min-w-0 min-h-0">
      <svg
        className="absolute inset-0 w-full h-full"
        role="group"
        aria-label={ariaLabel}
      >
        {filteredData && scales && colorScale && width > 0 && height > 0 && (
          <ScatterLayers
            data={filteredData}
            scales={scales}
            colorScale={colorScale}
            marks={marks}
            text={text}
            {...dimensions}
            brushRange={brushRange}
            onBrush={onBrush}
          />
        )}
      </svg>
    </div>
  );
}
