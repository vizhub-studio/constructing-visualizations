import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';

export interface CircleDataPoint {
  id: number;
  x: number;
  y: number;
}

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
    .attr('tabindex', 0)
    .attr('role', 'button')
    .attr('aria-label', (d) => `Point ${d.id + 1}: ${d.x}, ${d.y}`)
    .attr('aria-pressed', (d) => String(d.id === selectedCircleId))
    .style('cursor', 'pointer')
    .on('focus', function () {
      this.style.outline = '2px solid #2563eb';
      this.style.outlineOffset = '3px';
    })
    .on('blur', function () {
      this.style.outline = '';
      this.style.outlineOffset = '';
    })
    .on('keydown', (event: KeyboardEvent, d) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      setSelectedCircleId(d.id);
    })
    .on('click', (_event, d) => {
      setSelectedCircleId(d.id);
    });
}
