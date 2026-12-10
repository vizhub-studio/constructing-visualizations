import { usePenguinsDataset } from './usePenguinsDataset';
import { useDimensions } from './useDimensions';
import { DataStatus } from './DataStatus';
import { useHistogram } from './useHistogram';
import { HistogramPlot } from './HistogramPlot';
import { HistogramLabels } from './HistogramLabels';

export function BasicHistogram() {
  const { data, error } = usePenguinsDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const { bins, scales } = useHistogram(data, width, height);
  return (
    <div ref={ref} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Histogram of Palmer Penguins body mass"
      >
        {bins && scales && (
          <>
            <HistogramPlot {...{ bins, scales, height }} />
            <HistogramLabels {...{ width, height }} />
          </>
        )}
      </svg>
    </div>
  );
}
