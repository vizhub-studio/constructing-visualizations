import { DataStatus } from './DataStatus';
import { useMemo } from 'react';
import { useDimensions } from './useDimensions';
import { useReligionDataset } from './useReligionDataset';
import { religionPopulations } from './model';
import { makeScales, margin } from './scales';
import { StackedBarPlot } from './StackedBarPlot';

const description =
  'Normalized stacked bar chart of religious composition in 2020';
const { left, right, top, bottom } = margin;

export function NormalizedStackedBarChart() {
  const { data, error } = useReligionDataset();
  const { ref, dimensions } = useDimensions();
  const model = useMemo(
    () => (data ? religionPopulations(data) : null),
    [data],
  );
  const scales = useMemo(
    () =>
      model?.bars.length &&
      dimensions &&
      dimensions.width > left + right &&
      dimensions.height > top + bottom
        ? makeScales(model, dimensions.width, dimensions.height)
        : null,
    [model, dimensions],
  );
  return (
    <div ref={ref} className="relative w-full h-full">
      <DataStatus data={model?.bars ?? null} error={error}
        loadingMessage="Loading religion data…" emptyMessage="No religion records" />
      {!error && model && scales && dimensions ? (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={description}
        >
          <StackedBarPlot {...{ model, scales, ...dimensions }} />
        </svg>
      ) : null}
    </div>
  );
}
