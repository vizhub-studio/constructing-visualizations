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
    if (!data?.length) return null;
    const valid = data.filter(d => Number.isFinite(xValue(d)) && Number.isFinite(yValue(d)));
    if (!valid.length) return null;
    const padded = (accessor: Accessor) => {
      const [min = 0, max = 0] = extent(valid, accessor);
      const padding = (max - min) * 0.03 || Math.abs(min) * 0.03 || 1;
      return [min - padding, max + padding];
    };

    const xScale = scaleLinear()
      .domain(padded(xValue))
      .range([margin.left, width - margin.right]);

    const yScale = scaleLinear()
      .domain(padded(yValue))
      .range([height - margin.bottom, margin.top]);

    return { xScale, yScale };
  }, [data, dimensions, margin, xValue, yValue]);
}
