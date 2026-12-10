import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import type { HistogramBin } from './bins';

export type Rects = Selection<
  SVGRectElement,
  HistogramBin,
  SVGGElement,
  unknown
>;

// Where every bar sits vertically once its transition has finished.
export interface BinGeometry {
  top: (bin: HistogramBin) => number;
  height: (bin: HistogramBin) => number;
  baseline: number;
}

export const binGeometry = (y: ScaleLinear<number, number>): BinGeometry => ({
  top: (bin) => y(bin.length),
  height: (bin) => y(0) - y(bin.length),
  baseline: y(0),
});
