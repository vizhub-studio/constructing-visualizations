import { useMemo } from 'react';
import { getDomains } from './getDomains';
import type { Accessor } from './getDomains';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './usePenguinsDataset';

export type { Accessor } from './getDomains';

export interface UseScalesOptions {
  data: PenguinRow[] | null;
  width: number;
  height: number;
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
  xValue,
  yValue,
}: UseScalesOptions): Scales | null {
  return useMemo(() => {
    const domains = getDomains(data, xValue, yValue);
    if (!domains) return null;

    return {
      // The domain maps data space, and the range maps to screen space.
      xScale: scaleLinear()

        .domain(domains.xDomain)
        .range([0, width]),
      yScale: scaleLinear()
        .domain(domains.yDomain)
        // Flip the y range so that larger values appear higher on the screen.
        .range([height, 0]),
    };
  }, [data, width, height, xValue, yValue]);
}
