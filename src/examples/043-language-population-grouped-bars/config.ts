import type { GroupedCell } from './groupedBars';

export const margin = { top: 64, right: 20, bottom: 80, left: 80 };
export const palette = ['#4c78a8', '#f58518'];
export const axisLabelFontSize = 14;
export const cellKey = (cell: GroupedCell) => cell.language + '|' + cell.group;
