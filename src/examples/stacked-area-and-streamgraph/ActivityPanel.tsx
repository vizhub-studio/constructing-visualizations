import { useMemo, useState } from 'react';
import { useActivityDataset } from './useActivityDataset';
import { useDimensions } from './useDimensions';
import { ActivityPlot } from './ActivityPlot';
import { ColorLegend } from './ColorLegend';
import { prepareModel, makeLayers } from './model';

export function ActivityPanel({ stream }: { stream: boolean }) {
  const { data, error } = useActivityDataset();
  const [hoveredActivity, setHoveredActivity] = useState<string | null>(null);
  const { ref, dimensions } = useDimensions();
  const model = useMemo(() => (data ? prepareModel(data) : null), [data]);
  const layers = useMemo(
    () => model && makeLayers(model, stream),
    [model, stream],
  );
  const plot = { stream, hoveredActivity };
  return (
    <div className="flex flex-1 min-h-0 min-w-0 flex-col lg:flex-row">
      <div ref={ref} className="relative flex-1 min-h-0 min-w-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !model ? (
          <p>Loading activity shares…</p>
        ) : (
          dimensions &&
          layers && (
            <ActivityPlot {...plot} {...dimensions} {...{ model, layers }} />
          )
        )}
      </div>
      {model && (
        <ColorLegend
          colorScale={model.color}
          labels={model.labels}
          {...{ hoveredActivity, setHoveredActivity }}
        />
      )}
    </div>
  );
}
