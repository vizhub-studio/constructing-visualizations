import type { Dimensions } from './useDimensions';
import type { ScaleOrdinal } from 'd3-scale';
import { margin } from './config';
import { legendGap, legendTickSpacing } from './legendConfig';

export function legendPosition(
  colorScale: ScaleOrdinal<string, string>,
  { width, height }: Dimensions,
) {
  const tickCount = colorScale.domain().length;
  const legendHeight = Math.max(tickCount - 1, 0) * legendTickSpacing;
  const plotCenterY = (margin.top + height - margin.bottom) / 2;
  return {
    x: width - margin.right + legendGap,
    y: plotCenterY - legendHeight / 2,
  };
}
