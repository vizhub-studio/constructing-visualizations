import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { renderAreas, highlightAreas } from './renderAreas';
import { clockLabel } from './clockLabel';
import type { prepareModel, makeLayers } from './model';
import type { makeScales } from './scales';

export function useRenderAreas({
  model,
  layers,
  scales,
  stream,
  hoveredActivity,
}: {
  model: ReturnType<typeof prepareModel>;
  layers: ReturnType<typeof makeLayers>;
  scales: ReturnType<typeof makeScales>;
  stream: boolean;
  hoveredActivity: string | null;
}) {
  const marks = useRef<SVGGElement>(null),
    xAxis = useRef<SVGGElement>(null),
    yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!scales || !marks.current || !xAxis.current || !yAxis.current) return;
    renderAreas(
      marks.current,
      layers,
      scales.x,
      scales.y,
      model.color,
      model.labels,
    );
    select(xAxis.current).style('font-size', '12px').call(
      axisBottom(scales.x)
        .tickValues([0, 360, 720, 1080, 1439])
        .tickFormat(clockLabel),
    );
    if (stream) select(yAxis.current).selectAll('*').remove();
    else select(yAxis.current)
      .style('font-size', '12px')
      .call(axisLeft(scales.y).ticks(4, '.0%'));
  }, [model, layers, scales, stream]);
  useEffect(() => {
    if (marks.current) highlightAreas(marks.current, hoveredActivity);
  }, [model, layers, scales, hoveredActivity]);
  return { marks, xAxis, yAxis };
}
