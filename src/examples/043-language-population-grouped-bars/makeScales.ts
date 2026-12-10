import { max } from 'd3-array';
import { scaleBand, scaleLinear } from 'd3-scale';
import { type groupedBars, measureValue } from './groupedBars';
import type { GroupedCell } from './GroupedCell';
import type { Measure } from './groupings';
import { margin } from './config';

export function makeScales(
  model: ReturnType<typeof groupedBars> | null,
  cells: GroupedCell[] | null,
  measure: Measure,
  width: number,
  height: number,
) {
  if (
    !model ||
    !cells?.length ||
    width <= margin.left + margin.right ||
    height <= margin.top + margin.bottom
  )
    return null;
  const x0 = scaleBand<string>()
    .domain(model.languages)
    .range([margin.left, width - margin.right])
    .padding(0.2);
  const x1 = scaleBand<string>()
    .domain(model.groups)
    .range([0, x0.bandwidth()])
    .padding(0.05);
  const top = max(cells, (cell) => measureValue(cell, measure)) ?? 1;
  const y = scaleLinear()
    .domain([0, top])
    .nice()
    .range([height - margin.bottom, margin.top]);
  return { x0, x1, y };
}
