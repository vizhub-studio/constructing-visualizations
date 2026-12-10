// Margin reserves space around the plot for the title, axes, and axis labels.
export const margin = { top: 60, right: 30, bottom: 70, left: 80 };

export const title = 'Palmer Penguins';
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const xAxisLabelOffset = 44;
export const yAxisLabelOffset = 40;
export const yAxisLabel = 'Count';

// Histogram bars. Every bar encodes a count with length, so one flat color is
// enough; the hovered bar fades slightly to show which interval the readout
// describes.
export const barFill = '#d0d0d0';
export const hoveredBarFill = '#000';
export const binGap = 1;

// Bars and axes share one duration so an old generation shrinks away at the
// same speed the new generation grows. Linear easing keeps interrupted
// transitions, such as those produced by dragging the bin slider, from
// lurching between curves.
export const transitionDuration = 800;

// The range slider covers the useful part of the curve where too few bins hide
// the shape and too many bins turn the histogram into noise.
export const defaultBinCount = 20;
export const minBinCount = 2;
export const maxBinCount = 50;
