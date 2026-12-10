import type { Interval } from './config';
import { HistogramPlot } from './HistogramPlot';
import { useDimensions } from './useDimensions';
import { useHistogramScales } from './useHistogramScales';
import type { PenguinRow } from './usePenguinsDataset';

interface Props {
  data: PenguinRow[];
  filteredData: PenguinRow[];
  value: (row: PenguinRow) => number;
  label: string;
  interval: Interval | null;
  onInterval: (range: Interval | null) => void;
}

export function Histogram(props: Props) {
  const { data, filteredData, value, label, interval, onInterval } = props;
  const { ref, dimensions } = useDimensions();
  const { width, height } = dimensions;
  const view = useHistogramScales({ data, filteredData, value, width, height });
  return (
    <div ref={ref} className="relative w-full h-full min-h-[180px]">
      {view.plot && (
        <HistogramPlot
          label={label}
          size={dimensions}
          view={view}
          interval={interval}
          onInterval={onInterval}
        />
      )}
    </div>
  );
}
