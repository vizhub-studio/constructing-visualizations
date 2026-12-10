import { Histogram } from './Histogram';
import type { attributes, Interval } from './config';
import type { PenguinRow } from './usePenguinsDataset';

interface Props {
  attribute: (typeof attributes)[number];
  data: PenguinRow[];
  filteredData: PenguinRow[];
  interval: Interval | null;
  onChange: (range: Interval | null) => void;
}

// One histogram with its own button for clearing its interval.
export function HistogramPanel(props: Props) {
  const { attribute, data, filteredData, interval, onChange } = props;
  return (
    <section className="flex flex-col min-h-[200px]">
      <button className="text-sm self-end" onClick={() => onChange(null)}>
        Clear {attribute.label}
      </button>
      <Histogram
        data={data}
        filteredData={filteredData}
        value={attribute.value}
        label={attribute.label}
        interval={interval}
        onInterval={onChange}
      />
    </section>
  );
}
