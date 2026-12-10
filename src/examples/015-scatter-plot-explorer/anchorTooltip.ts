import type { IndexedCell } from './cellPointers';
import type { PenguinRow } from './PenguinRow';
import type { Placement } from './voronoiCells';
import { toViewportPoint } from './toViewportPoint';
import type { TooltipState } from './Tooltip';

interface Options extends Placement {
  setTooltip: (tooltip: TooltipState | null) => void;
}

export function anchorTooltip(options: Options) {
  const { xScale, yScale, xValue, yValue, setTooltip } = options;
  return (event: PointerEvent, cell: IndexedCell<PenguinRow>) => {
    const svg = (event.currentTarget as SVGPathElement).ownerSVGElement;
    const x = xScale(xValue(cell.row));
    const anchor = svg && toViewportPoint(svg, x, yScale(yValue(cell.row)));
    if (anchor) setTooltip({ ...anchor, index: cell.index });
  };
}
