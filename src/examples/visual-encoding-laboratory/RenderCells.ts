import type { Selection } from 'd3-selection';

export type CellsSelection = Selection<SVGGElement, unknown, null, undefined>;

export interface CellOptions {
  values: number[];
  cellWidth: number;
  cellHeight: number;
}

export type RenderCells = (
  selection: CellsSelection,
  options: CellOptions,
) => void;
