import { useRef } from 'react';

export function useHistogramLayers() {
  return {
    bars: useRef<SVGGElement>(null),
    bands: useRef<SVGGElement>(null),
    xAxis: useRef<SVGGElement>(null),
    yAxis: useRef<SVGGElement>(null),
    brush: useRef<SVGGElement>(null),
  };
}

export type HistogramLayers = ReturnType<typeof useHistogramLayers>;
