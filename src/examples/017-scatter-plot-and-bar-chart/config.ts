import type { PenguinRow } from './usePenguinsDataset';
import type { Margin } from './margin';

// Shared configuration for the two coordinated views. Keeping every tweakable
// value here keeps the scatter plot and the bar chart visually consistent even
// though they are otherwise independent projections of the same records.
export const margin: Margin = { top: 60, right: 30, bottom: 60, left: 80 };
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 40;

// One title per view.
export const scatterTitle = 'Palmer Penguins';
export const barChartTitle = 'Species Summary';

// Animation. Marks and bars stagger into place so a change of encoding reads as
// a transition rather than a jump, and the two views feel like one system.
export const scatterStaggerMaxDelay = 500;
export const scatterDuration = 800;
export const barDuration = 800;
export const barStaggerMaxDelay = 300;
export const axisTransitionDelay = 100;
export const axisTransitionDuration = 600;

// Scatter plot marks and bar chart geometry.
export const markRadius = 3;
export const hoveredMarkRadius = 5;
export const barPadding = 0.25;

// Coordinated highlighting. When a species is hovered in either view, the marks
// and bars that do not belong to it fade, so the two views reveal that they are
// showing the same records.
export const fadedOpacity = 0.15;
export const transitionDuration = 300;

// Color encoding for species, shared by the scatter plot marks and the bars.
export const colorRange = ['#4E79A7', '#F28E2B', '#59A14F'];
export const colorValue = (row: PenguinRow) => row.species;
