import { census } from './census.ts';
import type { GroupedCell } from './GroupedCell.ts';

export const margin = { top: 64, right: 20, bottom: 80, left: 80 };
export const palette = ['#4c78a8', '#f58518'];
export const axisLabelFontSize = 14;
export const cellKey = (cell: GroupedCell) => cell.language + '|' + cell.group;

export function chartTitle(group: string) {
  return (
    `Population by language and ${group.toLowerCase()}, ` +
    `${census.country} census ${census.year}`
  );
}
