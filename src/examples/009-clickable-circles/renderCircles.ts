import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import type { CircleDataPoint } from './CircleDataPoint';
import { bindCircleInteraction } from './bindCircleInteraction';


export interface RenderCirclesOptions {
  data: CircleDataPoint[];
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  selectedCircleId: number | null;
  setSelectedCircleId: (id: number) => void;
}

const RADIUS = 34;

export function renderCircles(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderCirclesOptions,
) {
  const { data, xScale, yScale, selectedCircleId, setSelectedCircleId } =
    options;

  selection
    .selectAll<SVGCircleElement, CircleDataPoint>('circle')
    .data(data, (d) => d.id)
    .join('circle')
    .attr('cx', (d) => xScale(d.x))
    .attr('cy', (d) => yScale(d.y))
    .attr('r', RADIUS)
    .attr('fill', (d) => (d.id === selectedCircleId ? 'white' : 'black'))
    .attr('stroke', (d) => (d.id === selectedCircleId ? 'black' : 'none'))
    .attr('stroke-width', 5)
    .call(bindCircleInteraction, selectedCircleId, setSelectedCircleId);
}
