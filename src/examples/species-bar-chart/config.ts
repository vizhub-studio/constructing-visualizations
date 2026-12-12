import type { Margin } from './margin';

export const margin: Margin = { top: 60, right: 30, bottom: 60, left: 88 };
export const title = 'Palmer Penguins';
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const xAxisLabel = 'Species';
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 52;

export const barDuration = 800;
export const barStaggerMaxDelay = 300;
export const axisTransitionDelay = 100;
export const axisTransitionDuration = 600;
export const barPadding = 0.2;

export interface SpeciesDatum {
  species: string;
  value: number;
}

export const xValue = (datum: SpeciesDatum) => datum.species;
export const yValue = (datum: SpeciesDatum) => datum.value;
