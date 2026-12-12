import type { Interval } from './config';
import { HistogramLabels } from './HistogramLabels';
import { margin } from './plotStyle';
import { useAxes } from './useAxes';
import { useBinLayers } from './useBinLayers';
import { useBrush } from './useBrush';
import type { HistogramView } from './useHistogramScales';

interface Props {
  label: string;
  size: { width: number; height: number };
  view: HistogramView;
  interval: Interval | null;
  onInterval: (range: Interval | null) => void;
}

export function HistogramPlot({
  label,
  size,
  view,
  interval,
  onInterval,
}: Props) {
  const { width, height } = size;
  const { baselineLayer, selectedLayer } = useBinLayers(view);
  const { xAxis, yAxis } = useAxes(view.plot);
  const brushLayer = useBrush({ plot: view.plot, size, interval, onInterval });
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      role="group"
      aria-label={label + ' histogram'}
    >
      <HistogramLabels label={label} width={width} height={height} />
      <g ref={baselineLayer} className="baseline-bins" />
      <g ref={selectedLayer} className="selected-bins" />
      <g
        ref={xAxis}
        transform={'translate(0,' + (height - margin.bottom) + ')'}
      />
      <g ref={yAxis} transform={'translate(' + margin.left + ',0)'} />
      <g ref={brushLayer} />
    </svg>
  );
}
