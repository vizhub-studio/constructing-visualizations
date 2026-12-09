import { useMemo } from 'react';
import { extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './usePenguinsDataset';

export interface Accessor {
  (row: PenguinRow): number;
}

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
    // No data yet, so no scales can be constructed.
    if (!data?.length) return null;
    const valid = data.filter(
      (d) => Number.isFinite(xValue(d)) && Number.isFinite(yValue(d)),
    );
    const [xMin, xMax] = extent(valid, xValue);
    const [yMin, yMax] = extent(valid, yValue);
    if (
      xMin === undefined ||
      xMax === undefined ||
      yMin === undefined ||
      yMax === undefined
    )
      return null;

    return {
      // The domain maps data space, and the range maps to screen space.
      xScale: scaleLinear()
        // `extent` returns the min and max of the data for the domain.
        .domain([xMin, xMax])
        .range([0, width]),
      yScale: scaleLinear()
        .domain([yMin, yMax])
        // Flip the y range so that larger values appear higher on the screen.
        .range([height, 0]),
    };
  }, [data, width, height, xValue, yValue]);
}
