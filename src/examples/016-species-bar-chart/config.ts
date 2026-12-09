import type { Margin } from './margin';

// Chart configuration. All tweakable values live here in one place so they
// can be adjusted without hunting through the components and render functions.
export const margin: Margin = { top: 60, right: 30, bottom: 60, left: 80 };
export const title = 'Palmer Penguins';
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const xAxisLabel = 'Species';
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 40;

// Animation. Bars grow up from the baseline and stagger slightly, so changing
// the measure reads as a transition rather than a jump.
export const barDuration = 800;
export const barStaggerMaxDelay = 300;
export const axisTransitionDelay = 100;
export const axisTransitionDuration = 600;
export const barPadding = 0.2;

// One aggregated bar: a species and the value for the selected measure. The
// accessors below describe how each datum maps onto the visual channels, so
// the scales and the bars agree on the same mapping.
export interface SpeciesDatum {
  species: string;
  value: number;
}

export const xValue = (datum: SpeciesDatum) => datum.species;
export const yValue = (datum: SpeciesDatum) => datum.value;
