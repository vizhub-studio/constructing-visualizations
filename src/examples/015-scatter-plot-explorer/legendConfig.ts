// Horizontal color legend configuration. The legend lives in the header as its
// own small SVG, laid out left to right rather than stacked vertically.
export const legendLabel = 'Species';
export const legendLabelWidth = 64;
export const legendHeight = 40;
export const legendTickSpacing = 120;
export const legendTickPadding = 14;
export const legendDotRadius = 7;
export const legendFontSize = 14;

// The ticks start after the label, centered vertically in the legend.
export const legendTicksTransform = `translate(${legendLabelWidth}, ${
  legendHeight / 2
})`;
export const legendWidth = (tickCount: number) =>
  legendLabelWidth + tickCount * legendTickSpacing;
