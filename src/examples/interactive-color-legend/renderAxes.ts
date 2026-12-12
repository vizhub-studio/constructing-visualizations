import { axisBottom, axisLeft } from 'd3-axis';
import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';

export interface RenderAxesOptions {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
}

export function renderAxes(
  axes: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderAxesOptions,
) {
  const { xScale, yScale } = options;

  axes
    .select<SVGGElement>('g.x-axis')
    .call(axisBottom(xScale))
    .attr('font-size', 12);
  axes
    .select<SVGGElement>('g.y-axis')
    .call(axisLeft(yScale))
    .attr('font-size', 12);
}
