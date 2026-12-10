import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './PenguinRow';
import type { Margin } from './margin';

type Accessor = (row: PenguinRow) => number;

export interface UseScatterScalesOptions {
  data: PenguinRow[] | null;
  dimensions: Dimensions | null;
  margin: Margin;
  xValue: Accessor;
  yValue: Accessor;
}

export interface ScatterScales {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
}

export function useScatterScales({
  data,
  dimensions,
  margin,
  xValue,
  yValue,
}: UseScatterScalesOptions): ScatterScales | null {
  return useMemo(() => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
    if (width <= margin.left + margin.right) return null;
    if (height <= margin.top + margin.bottom) return null;
    // No data yet, so no scales can be constructed.
    if (!data) return null;

    // The domain maps data space, and the range maps to screen space. The range
    // is inset by the margin so the plot area leaves room for axes and labels.
    const xScale = scaleLinear()
      .domain(extent(data, xValue) as [number, number])
      .range([margin.left, width - margin.right]);

    // Flip the y range so that larger values appear higher on the screen.
    const yScale = scaleLinear()
      .domain(extent(data, yValue) as [number, number])
      .range([height - margin.bottom, margin.top]);

    return { xScale, yScale };
  }, [data, dimensions, margin, xValue, yValue]);
}
