import type { ScaleLinear } from 'd3-scale';
import { binGap } from './config';
import { binEnd, binFrequency, binStart } from './binAccessors';
import type { HistogramBin } from './binAccessors';

// Every bar grows from the baseline. The one-pixel gap separates adjacent
// intervals, which helps the eye read the bars as discrete bins.
export function barGeometry(
  xScale: ScaleLinear<number, number>,
  yScale: ScaleLinear<number, number>,
) {
  const baseline = yScale(0);
  const barX = (bin: HistogramBin) => xScale(binStart(bin)) + binGap / 2;
  const barWidth = (bin: HistogramBin) =>
    Math.max(0, xScale(binEnd(bin)) - xScale(binStart(bin)) - binGap);
  const barTop = (bin: HistogramBin) => yScale(binFrequency(bin));
  const barHeight = (bin: HistogramBin) => Math.max(0, baseline - barTop(bin));
  return { baseline, barX, barWidth, barTop, barHeight };
}

export type BarGeometry = ReturnType<typeof barGeometry>;
