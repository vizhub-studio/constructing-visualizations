import { useMemo } from 'react';
import { binValues } from './bins';
import type { ColorScale } from './ColorScale';
import { histogramScales } from './histogramScales';
import { HistogramPlot } from './HistogramPlot';
import type { Interval } from './types';
import { useDimensions } from './useDimensions';

interface Props {
  values: number[];
  colorScale: ColorScale;
  brushed: Interval | null;
  onChange: (interval: Interval | null) => void;
}

export function ValueHistogram(props: Props) {
  const { values, colorScale, brushed, onChange } = props;
  const { ref, dimensions } = useDimensions();
  const bins = useMemo(() => binValues(values), [values]);
  const scales = useMemo(
    () =>
      dimensions && histogramScales(bins, dimensions.width, dimensions.height),
    [bins, dimensions],
  );

  return (
    <div ref={ref} className="min-h-[160px] flex-1 w-full">
      {scales && (
        <HistogramPlot {...{ bins, scales, colorScale, brushed, onChange }} />
      )}
    </div>
  );
}
