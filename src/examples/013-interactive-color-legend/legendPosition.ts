import type { ScaleOrdinal } from 'd3-scale';
import { margin } from './config';
import { legendGap, legendTickSpacing } from './legendConfig';

// The legend lives in the right margin band, vertically centered on the
// plot area so it stays clear of the marks at any container size.
export function legendPosition(
  colorScale: ScaleOrdinal<string, string>,
  width: number,
  height: number,
) {
  const tickCount = colorScale.domain().length;
  const legendHeight = Math.max(tickCount - 1, 0) * legendTickSpacing;
  const plotCenterY = (margin.top + height - margin.bottom) / 2;
  return {
    x: width - margin.right + legendGap,
    y: plotCenterY - legendHeight / 2,
  };
}
