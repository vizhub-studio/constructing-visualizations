import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { max } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import { binEnd, binFrequency, binStart } from './binAccessors';
import type { HistogramBin } from './binAccessors';
import type { Margin } from './margin';

export interface UseScalesOptions {
  bins: HistogramBin[] | null;
  dimensions: Dimensions | null;
  margin: Margin;
}

export interface Scales {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
}

export function useScales({
  bins,
  dimensions,
  margin,
}: UseScalesOptions): Scales | null {
  return useMemo(() => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
    // Draw only with data and a positive plot area.
    if (
      !bins?.length ||
      width <= margin.left + margin.right ||
      height <= margin.top + margin.bottom
    )
      return null;

    // The first and last bin boundaries define the nice x domain.
    const xScale = scaleLinear()
      .domain([binStart(bins[0]), binEnd(bins[bins.length - 1])])
      .range([margin.left, width - margin.right]);

    // Counts start at zero and use a little headroom above the tallest bar.
    const yScale = scaleLinear()
      .domain([0, max(bins, binFrequency) ?? 0])
      .nice()
      .range([height - margin.bottom, margin.top]);

    return { xScale, yScale };
  }, [bins, dimensions, margin]);
}
