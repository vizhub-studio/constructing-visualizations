import type { PenguinRow } from './PenguinRow';

export const colorValue = (row: PenguinRow) => row.body_mass_g;

export const title = 'Penguins sorted by body mass (g), one stripe each';
export const titleFontSize = 18;
export const margin = { top: 70, right: 40, bottom: 110, left: 40 };

export const classCounts = [3, 4, 5, 6, 7];
export const defaultClassCount = 5;
export const rampSteps = 60;
export const seamOverlap = 0.5;

export const legendGap = 30;
export const legendHeight = 24;
export const legendLabelOffset = 18;
export const legendFontSize = 12;
