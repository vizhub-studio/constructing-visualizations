import { useMemo } from 'react';
import { getDomains } from './getDomains';
import type { Accessor } from './getDomains';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './usePenguinsDataset';
import type { Margin } from './margin';

export type { Accessor } from './getDomains';

export interface UseScalesOptions {
  data: PenguinRow[] | null;
  width: number;
  height: number;
  margin: Margin;
  xValue: Accessor;
  yValue: Accessor;
}

export interface Scales {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
}

export function useScales({
  data,
  width,
  height,
  margin,
  xValue,
  yValue,
}: UseScalesOptions): Scales | null {
  return useMemo(() => {
    const domains = getDomains(data, xValue, yValue);
    if (!domains) return null;

    // Inset the ranges to leave room for axes and labels.
    const xScale = scaleLinear()

      .domain(domains.xDomain)
      .range([margin.left, width - margin.right]);

    // Flip the y range so that larger values appear higher on the screen.
    const yScale = scaleLinear()
      .domain(domains.yDomain)
      .range([height - margin.bottom, margin.top]);

    return { xScale, yScale };
  }, [data, width, height, margin, xValue, yValue]);
}
