import type { Selection } from 'd3-selection';
import { bindCellPointers, type IndexedCell } from './cellPointers';
import { xValue, yValue } from './config';
import type { PenguinRow } from './PenguinRow';
import type { Scales } from './useScales';
import type { TooltipState } from './Tooltip';
import { toViewportPoint } from './toViewportPoint';

type Cell = IndexedCell<PenguinRow>;

export function bindTooltipPointers(
  paths: Selection<SVGPathElement, Cell, SVGGElement, unknown>,
  group: SVGGElement,
  { xScale, yScale }: Scales,
  setTooltip: (tooltip: TooltipState | null) => void,
) {
  return bindCellPointers(
    paths,
    group,
    (event, cell) => {
      const svg = (event.currentTarget as SVGPathElement).ownerSVGElement;
      if (!svg) return;
      const x = xScale(xValue(cell.row));
      const y = yScale(yValue(cell.row));
      const anchor = toViewportPoint(svg, x, y);
      if (anchor) setTooltip({ ...anchor, index: cell.index });
    },
    () => setTooltip(null),
  );
}
