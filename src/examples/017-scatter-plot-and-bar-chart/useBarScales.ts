import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { max } from 'd3-array';
import { scaleBand, scaleLinear } from 'd3-scale';
import type { ScaleBand, ScaleLinear } from 'd3-scale';
import { barPadding } from './config';
import type { SpeciesDatum } from './speciesDatum';
import type { Margin } from './margin';

export interface UseBarScalesOptions {
  data: SpeciesDatum[] | null;
  dimensions: Dimensions | null;
  margin: Margin;
  xValue: (datum: SpeciesDatum) => string;
  yValue: (datum: SpeciesDatum) => number;
}

export interface BarScales {
  xScale: ScaleBand<string>;
  yScale: ScaleLinear<number, number>;
}

export function useBarScales({
  data,
  dimensions,
  margin,
  xValue,
  yValue,
}: UseBarScalesOptions): BarScales | null {
  return useMemo(() => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
    if (width <= margin.left + margin.right) return null;
    if (height <= margin.top + margin.bottom) return null;
    if (!data) return null;

    // A band scale places one equally wide slot per species, with padding
    // between the slots. `bandwidth()` later gives the width of each bar.
    const xScale = scaleBand<string>()
      .domain(data.map(xValue))
      .range([margin.left, width - margin.right])
      .padding(barPadding);

    // Bars encode magnitude by length, so the quantitative axis must start at
    // zero. `.nice()` rounds the top of the domain to a pleasant tick value.
    const yScale = scaleLinear()
      .domain([0, max(data, yValue) ?? 0])
      .nice()
      .range([height - margin.bottom, margin.top]);

    return { xScale, yScale };
  }, [data, dimensions, margin, xValue, yValue]);
}
