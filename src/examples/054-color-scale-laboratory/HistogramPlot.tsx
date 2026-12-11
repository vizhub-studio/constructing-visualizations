import type { ValueBin } from './bins';
import type { ColorScale } from './ColorScale';
import type { HistogramScales } from './histogramScales';
import { HistogramSvg } from './HistogramSvg';
import type { Interval } from './types';
import { useHistogramLayers } from './useHistogramLayers';
import { useHistogramMarks } from './useHistogramMarks';
import { useValueBrush } from './useValueBrush';

interface Props {
  bins: ValueBin[];
  scales: HistogramScales;
  colorScale: ColorScale;
  brushed: Interval | null;
  onChange: (interval: Interval | null) => void;
}

export function HistogramPlot(props: Props) {
  const { bins, scales, colorScale, brushed, onChange } = props;
  const { width, height } = scales;
  const layers = useHistogramLayers();
  useHistogramMarks(layers, { bins, scales, colorScale });
  useValueBrush(layers.brush, scales, brushed, onChange);

  return <HistogramSvg width={width} height={height} layers={layers} />;
}
