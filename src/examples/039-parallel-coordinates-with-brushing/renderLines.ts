import { select } from 'd3-selection';
import type { ModelRow } from './openRouterModels';

type Path = (row: ModelRow) => string | null;

export function renderLines(
  layer: SVGGElement,
  rows: ModelRow[],
  path: Path,
  color: string,
  opacity: number,
) {
  select(layer)
    .selectAll<SVGPathElement, ModelRow>('path')
    .data(rows, (row) => row.model_id)
    .join('path')
    .attr('data-model-id', (row) => row.model_id)
    .attr('d', path)
    .attr('fill', 'none')
    .attr('stroke', color)
    .attr('opacity', opacity)
    .style('pointer-events', 'none');
}

// Keep the marks stable during gestures. No transition can race a rebrush.
export function highlightLines(layer: SVGGElement, selected: Set<ModelRow>) {
  select(layer)
    .selectAll<SVGPathElement, ModelRow>('path')
    .attr('visibility', (row) => (selected.has(row) ? 'visible' : 'hidden'));
}
