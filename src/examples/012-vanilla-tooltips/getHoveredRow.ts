import type { PenguinRow } from './PenguinRow';
import type { TooltipState } from './Tooltip';

export function getHoveredRow(
  tooltip: TooltipState | null,
  filteredData: PenguinRow[] | null,
) {
  return tooltip ? (filteredData?.[tooltip.index] ?? null) : null;
}
