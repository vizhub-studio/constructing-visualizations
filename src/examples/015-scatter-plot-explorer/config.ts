import type { PenguinRow } from './usePenguinsDataset';
import type { Margin } from './margin';

// Chart configuration. All tweakable values live here in one place so they
// can be adjusted without hunting through the components and render functions.
export const margin: Margin = { top: 60, right: 30, bottom: 60, left: 80 };
export const title = 'Palmer Penguins';
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 40;

// Marks configuration.
export const markRadius = 3;
export const hoveredMarkRadius = 5;

// Interaction configuration shared by the marks and the color legend.
export const fadedOpacity = 0.2;
export const transitionDuration = 300;

// Position animation. The per-item stagger makes the marks flow into their
// new positions whenever an encoding changes, rather than snapping.
export const circleStaggerMaxDelay = 500;
export const circleDuration = 800;
export const axisTransitionDelay = 100;
export const axisTransitionDuration = 600;

// Color encoding for the species legend.
export const colorValue = (row: PenguinRow) => row.species;
export const colorRange = ['#4E79A7', '#F28E2B', '#59A14F'];
