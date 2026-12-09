import type { IndexedCell } from './cellPointers';
import type { PenguinRow } from './usePenguinsDataset';
import type { Placement } from './voronoiCells';
import { toViewportPoint } from './toViewportPoint';
import type { TooltipState } from './Tooltip';

interface Options extends Placement {
  setTooltip: (tooltip: TooltipState | null) => void;
}

// Shows the tooltip at the hovered cell's mark, converted once from the
// SVG's own coordinates to viewport coordinates.
export function anchorTooltip(options: Options) {
  const { xScale, yScale, xValue, yValue, setTooltip } = options;
  return (event: PointerEvent, cell: IndexedCell<PenguinRow>) => {
    const svg = (event.currentTarget as SVGPathElement).ownerSVGElement;
    const x = xScale(xValue(cell.row));
    const anchor = svg && toViewportPoint(svg, x, yScale(yValue(cell.row)));
    if (anchor) setTooltip({ ...anchor, index: cell.index });
  };
}
