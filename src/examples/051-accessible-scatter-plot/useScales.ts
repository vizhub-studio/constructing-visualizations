import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './PenguinRow';
import type { Margin } from './margin';
export interface Accessor {
  (row: PenguinRow): number;
}
export interface UseScalesOptions {
  data: PenguinRow[] | null;
  dimensions: Dimensions | null;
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
  dimensions,
  margin,
  xValue,
  yValue,
}: UseScalesOptions): Scales | null {
  return useMemo(() => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
    if (width <= margin.left + margin.right) return null;
    if (height <= margin.top + margin.bottom) return null;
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
    const xScale = scaleLinear()
      .domain([xMin, xMax])
      .range([margin.left, width - margin.right]);
    const yScale = scaleLinear()
      .domain([yMin, yMax])
      .range([height - margin.bottom, margin.top]);
    return { xScale, yScale };
  }, [data, dimensions, margin, xValue, yValue]);
}
