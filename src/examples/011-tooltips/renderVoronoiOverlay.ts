import type { Selection } from 'd3-selection';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';
import { voronoiCells } from './voronoiCells';

export interface RenderVoronoiOverlayOptions extends Scales {
  data: PenguinRow[];
  width: number;
  height: number;
  setHoveredIndex: (index: number | null) => void;
  showVoronoi: boolean;
}

// An invisible Voronoi tessellation drawn on top of the marks. Each cell
// contains exactly one data point, so a cell acts as an oversized (and
// therefore easy to hit) target for the small circle at its center. The cell
// borders are hidden unless showVoronoi is set (the "V" easter egg).
export function renderVoronoiOverlay(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderVoronoiOverlayOptions,
) {
  const { data, width, height, setHoveredIndex, showVoronoi } = options;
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
    .on('mouseover', (_event, d) => {
      // d3 event listeners receive (event, datum) but not the index, so look
      // the hovered row up to recover its position in the dataset.
      setHoveredIndex(data.indexOf(d));
    })
    .on('mouseout', () => {
      setHoveredIndex(null);
    });
}
