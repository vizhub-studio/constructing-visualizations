import { useEffect } from 'react';
import type { ValueBin } from './bins';
import type { ColorScale } from './ColorScale';
import { colorBands } from './colorBands';
import type { HistogramScales } from './histogramScales';
import { renderAxes } from './renderAxes';
import { renderBands } from './renderBands';
import { renderBars } from './renderBars';
import type { HistogramLayers } from './useHistogramLayers';

interface Options {
  bins: ValueBin[];
  scales: HistogramScales;
  colorScale: ColorScale;
}

export function useHistogramMarks(layers: HistogramLayers, options: Options) {
  const { bars, bands, xAxis, yAxis } = layers;
  const { bins, scales, colorScale } = options;

  useEffect(() => {
    if (!bars.current || !bands.current) return;
    if (!xAxis.current || !yAxis.current) return;
    const bandData = colorBands(colorScale, scales.x.domain());
    renderBars(bars.current, bins, scales);
    renderBands(bands.current, bandData, scales);
    renderAxes(xAxis.current, yAxis.current, scales);
  }, [bars, bands, xAxis, yAxis, bins, scales, colorScale]);
}
