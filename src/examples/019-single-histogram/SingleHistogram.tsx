import { useMemo } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useDimensions } from './useDimensions';
import { useHistogramBins } from './useHistogramBins';
import { useHistogramControls } from './useHistogramControls';
import { useScales } from './useScales';
import { HistogramHeader } from './HistogramHeader';
import { HistogramPlot } from './HistogramPlot';
import { margin } from './config';
import { DataStatus } from './DataStatus';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

// A single histogram: one quantitative attribute is cut into intervals and the
// rows in each interval are counted. The menu changes which attribute is binned
// and the slider changes how many intervals d3.bin manufactures. Hovering a bar
// exposes the interval boundaries behind it.
export function SingleHistogram() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const controls = useHistogramControls();
  const { attribute, binCount } = controls;

  // Drop rows whose selected measurement is missing, so the reported row count
  // and the histogram describe exactly the same records.
  const rows = useMemo(
    () =>
      data?.filter((row) => Number.isFinite(attribute.accessor(row))) ?? null,
    [data, attribute],
  );

  const bins = useHistogramBins(rows, attribute, binCount);
  const { ref: divRef, dimensions } = useDimensions();
  const scales = useScales({ bins, dimensions, margin });

  return (
    <div className="flex flex-col w-full h-full">
      <HistogramHeader controls={controls} rows={rows} bins={bins} />
      <div ref={divRef} className="relative flex-1 min-h-0">
        <DataStatus data={data} error={error} />
        {dimensions && (
          <HistogramPlot
            controls={controls}
            bins={bins}
            scales={scales}
            size={dimensions}
          />
        )}
      </div>
    </div>
  );
}
