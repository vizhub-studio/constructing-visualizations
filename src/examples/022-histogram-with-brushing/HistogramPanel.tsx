import { clearButton } from './clearButton';
import { Histogram } from './Histogram';
import type { attributes, Interval } from './config';
import type { PenguinRow } from './PenguinRow';

interface Props {
  attribute: (typeof attributes)[number];
  data: PenguinRow[];
  filteredData: PenguinRow[];
  interval: Interval | null;
  onChange: (range: Interval | null) => void;
}

export function HistogramPanel(props: Props) {
  const { attribute, data, filteredData, interval, onChange } = props;
  return (
    <section className="flex h-full flex-col min-h-[200px]">
      <button className={clearButton} onClick={() => onChange(null)}>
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
