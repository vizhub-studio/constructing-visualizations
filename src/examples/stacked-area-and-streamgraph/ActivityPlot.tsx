import type { prepareModel, makeLayers } from './model';
import { useMemo } from 'react';
import { margin, makeScales } from './scales';
import { Labels } from './Labels';
import { useRenderAreas } from './useRenderAreas';
const { left, bottom } = margin;

export function ActivityPlot({
  width,
  height,
  ...plot
}: {
  width: number;
  height: number;
  model: ReturnType<typeof prepareModel>;
  layers: ReturnType<typeof makeLayers>;
  stream: boolean;
  hoveredActivity: string | null;
}) {
  const { layers } = plot;
  const scales = useMemo(
    () => makeScales(layers, width, height),
    [layers, width, height],
  );
  const { marks, xAxis, yAxis } = useRenderAreas({ ...plot, scales });
  if (!scales) return null;
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      role="img"
      aria-label="Weighted activity shares over a day"
    >
      <g ref={marks} className="marks" />
      <g className="axes">
        <g
          ref={xAxis}
          className="x-axis text-xs"
          transform={`translate(0,${height - bottom})`}
        />
        <g
          ref={yAxis}
          className="y-axis text-xs"
          transform={`translate(${left},0)`}
        />
      </g>
      <Labels width={width} height={height} stream={plot.stream} />
    </svg>
  );
}
