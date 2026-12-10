import { axisBottom, axisLeft } from 'd3-axis';
import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import { easeLinear } from 'd3-ease';
import 'd3-transition';
import { transitionDuration } from './config';
import { integerTicks } from './integerTicks';
import { countFormat } from './numberFormats';
import { removeStaleTicks } from './removeStaleTicks';

export interface RenderAxesOptions {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  xTickFormat: (value: number) => string;
}

export function renderAxes(
  axes: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderAxesOptions,
) {
  const { xScale, yScale, xTickFormat } = options;
  const yTicks = integerTicks(yScale);
  const xAxis = axes.select<SVGGElement>('g.x-axis');
  const yAxis = axes.select<SVGGElement>('g.y-axis');
  removeStaleTicks(xAxis, xScale.ticks(8));
  removeStaleTicks(yAxis, yTicks);

  xAxis
    .transition()
    .ease(easeLinear)
    .duration(transitionDuration)
    .call(
      axisBottom(xScale)
        .ticks(8)
        .tickFormat((value) => xTickFormat(Number(value))),
    )
    .attr('font-size', 12);

  yAxis
    .transition()
    .ease(easeLinear)
    .duration(transitionDuration)
    .call(
      axisLeft(yScale)
        .tickValues(yTicks)
        .tickFormat((value) => countFormat(Number(value))),
    )
    .attr('font-size', 12);
}
