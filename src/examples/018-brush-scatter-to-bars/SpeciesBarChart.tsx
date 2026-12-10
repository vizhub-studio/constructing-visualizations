import type { ScaleOrdinal } from 'd3-scale';
import { useDimensions } from './useDimensions';
import { useBarView } from './useBarView';
import { BackgroundBars } from './BackgroundBars';
import { Bars } from './Bars';
import { BarChartAxes } from './BarChartAxes';
import { Labels } from './Labels';
import { barChartTitle } from './config';
import type { Measure } from './measures';
import type { PenguinRow } from './usePenguinsDataset';

interface Props {
  data: PenguinRow[] | null;
  filteredData: PenguinRow[] | null;
  measure: Measure;
  colorScale: ScaleOrdinal<string, string> | null;
  hoveredSpecies: string | null;
  onHoverSpecies: (species: string | null) => void;
}

// Two bar layers over one shared scale: every row faded in the background and
// the brushed rows solid in front, so the bars show how the subset differs.
export function SpeciesBarChart(props: Props) {
  const { data, filteredData, measure, colorScale, ...hover } = props;
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;
  const view = useBarView({ data, filteredData, ...dimensions, measure });
  const { total, selected, scales, ariaLabel, text } = view;
  const ready = total && selected && scales && colorScale;
  const axes = { height, yTickFormat: measure.format };

  return (
    <div ref={divRef} className="relative flex-1 min-w-0 min-h-0">
      <svg
        className="absolute inset-0 w-full h-full"
        role="group"
        aria-label={ariaLabel}
      >
        {ready && width > 0 && height > 0 && (
          <>
            <BackgroundBars data={total} {...scales} colorScale={colorScale} />
            <Bars
              data={selected}
              {...scales}
              colorScale={colorScale}
              {...hover}
            />
            <BarChartAxes scales={scales} {...axes} />
            <Labels {...dimensions} title={barChartTitle} {...text} />
          </>
        )}
      </svg>
    </div>
  );
}
