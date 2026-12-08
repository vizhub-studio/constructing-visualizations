import type { Selection } from 'd3-selection';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';
import { voronoiCells } from './voronoiCells';
import { toViewportPoint } from './toViewportPoint';
import { xValue, yValue } from './config';
import type { TooltipState } from './Tooltip';

export interface RenderVoronoiOverlayOptions extends Scales {
  data: PenguinRow[];
  width: number;
  height: number;
  setTooltip: (tooltip: TooltipState | null) => void;
  showVoronoi: boolean;
}

// Invisible Voronoi cells over the marks, as in Example 011. Here the
// mouseover handler also converts the mark's position to viewport
// coordinates, so React only has to render a fixed-position element.
export function renderVoronoiOverlay(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderVoronoiOverlayOptions,
) {
  const { data, xScale, yScale, width, height } = options;
  const { setTooltip, showVoronoi } = options;
  const voronoi = voronoiCells(data, options, width, height);

  group
    .selectAll<SVGPathElement, PenguinRow>('path')
    .data(data)
    .join('path')
    .attr('d', (_d, i) => voronoi.renderCell(i))
    .attr('fill', 'none')
    .attr('stroke', showVoronoi ? 'black' : 'none')
    .attr('stroke-width', 1)
    .attr('pointer-events', 'all')
    .on('mouseover', (event, d) => {
      const svg = (event.currentTarget as SVGPathElement).ownerSVGElement;
      const x = xScale(xValue(d));
      const anchor = svg && toViewportPoint(svg, x, yScale(yValue(d)));
      // d3 passes the datum but not its index, so look the row up.
      if (anchor) setTooltip({ ...anchor, index: data.indexOf(d) });
    })
    .on('mouseout', () => setTooltip(null));
}
