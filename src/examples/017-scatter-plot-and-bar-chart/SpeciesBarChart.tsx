import type { ScaleOrdinal } from 'd3-scale';
import { useDimensions } from './useDimensions';
import { useBarView } from './useBarView';
import { Bars } from './Bars';
import { BarChartAxes } from './BarChartAxes';
import { Labels } from './Labels';
import { barChartTitle } from './config';
import type { Measure } from './measures';
import type { PenguinRow } from './usePenguinsDataset';

interface Props {
  data: PenguinRow[] | null;
  measure: Measure;
  colorScale: ScaleOrdinal<string, string> | null;
  hoveredSpecies: string | null;
  onHoverSpecies: (species: string | null) => void;
}

// The second coordinated view. It reads the same rows as the scatter plot but
// groups them by species and aggregates, giving one bar per species colored
// with the shared scale and linked through the shared hover state.
export function SpeciesBarChart(props: Props) {
  const { data, measure, colorScale, ...hover } = props;
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;
  const view = useBarView({ data, ...dimensions, measure });
  const { aggregated, scales, ariaLabel, text } = view;

  return (
    <div ref={divRef} className="relative flex-1 min-w-0 min-h-0">
      <svg
        className="absolute inset-0 w-full h-full"
        role="group"
        aria-label={ariaLabel}
      >
        {aggregated && scales && colorScale && width > 0 && height > 0 && (
          <>
            <Bars
              data={aggregated}
              {...scales}
              colorScale={colorScale}
              {...hover}
            />
            <BarChartAxes
              scales={scales}
              height={height}
              yTickFormat={measure.format}
            />
            <Labels {...dimensions} title={barChartTitle} {...text} />
          </>
        )}
      </svg>
    </div>
  );
}
