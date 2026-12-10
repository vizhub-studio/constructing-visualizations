import type { PenguinRow } from './usePenguinsDataset';

export const margin = { top: 60, right: 20, bottom: 60, left: 80 };
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 40;
export const targetBinCount = 20;
export const binGap = 1;
export const xAxisTicks = 8;
export const yAxisTicks = 5;
export const binValue = (penguin: PenguinRow) => penguin.body_mass_g;
