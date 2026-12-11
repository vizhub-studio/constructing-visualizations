import type { ScaleLinear } from 'd3-scale';
import type { HistogramBin } from './bins';
import type { MotionTiming } from './transitions';

export interface Options {
  x: ScaleLinear<number, number>;
  y: ScaleLinear<number, number>;
  bins: HistogramBin[];
  className: string;
  color: string;
  timing: MotionTiming | null;
  immediate: boolean;
}
