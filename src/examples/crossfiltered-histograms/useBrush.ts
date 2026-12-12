import { useRef } from 'react';
import type { Interval } from './config';
import { useBrushBehavior } from './useBrushBehavior';
import { useBrushSync } from './useBrushSync';
import type { Plot } from './useHistogramScales';

interface Options {
  plot: Plot | null;
  size: { width: number; height: number };
  interval: Interval | null;
  onInterval: (range: Interval | null) => void;
}

export function useBrush({ plot, size, interval, onInterval }: Options) {
  const brushLayer = useRef<SVGGElement>(null);
  const behavior = useBrushBehavior(brushLayer, plot, size, onInterval);
  useBrushSync(behavior, brushLayer, plot, interval);
  return brushLayer;
}
