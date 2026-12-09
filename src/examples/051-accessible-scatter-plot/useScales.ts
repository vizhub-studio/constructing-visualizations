import { useMemo } from 'react';
import { extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './usePenguinsDataset';
import type { Margin } from './margin';
export interface Accessor {
  (row: PenguinRow): number;
}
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
  }, [data, width, height, margin, xValue, yValue]);
}
