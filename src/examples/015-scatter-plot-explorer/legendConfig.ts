export const legendLabel = 'Species';
export const legendLabelWidth = 64;
export const legendHeight = 40;
export const legendTickSpacing = 120;
export const legendTickPadding = 14;
export const legendDotRadius = 7;
export const legendFontSize = 14;

export const legendTicksTransform = `translate(${legendLabelWidth}, ${
  legendHeight / 2
})`;
export const legendWidth = (tickCount: number) =>
  legendLabelWidth + tickCount * legendTickSpacing;
