import type { Selection } from 'd3-selection';
import type { CircleDataPoint } from './CircleDataPoint';

export function bindCircleInteraction(
  circles: Selection<SVGCircleElement, CircleDataPoint, SVGGElement, unknown>,
  selectedCircleId: number | null,
  setSelectedCircleId: (id: number) => void,
) {
  circles
    .attr('tabindex', 0)
    .attr('role', 'button')
    .attr('aria-label', (d) => `Point ${d.id + 1}: ${d.x}, ${d.y}`)
    .attr('aria-pressed', (d) => String(d.id === selectedCircleId))
    .style('cursor', 'pointer')
    .on('focus', function () {
      this.style.outline = this.matches(':focus-visible')
        ? '2px solid #2563eb'
        : 'none';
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
