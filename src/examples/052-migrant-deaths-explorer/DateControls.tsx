import { dateLabel, day } from './dates';
import type { DateRange } from './types';

export function DateControls({ domain, selected, onChange }: {
  domain: DateRange;
  selected: DateRange | null;
  onChange: (range: DateRange | null) => void;
}) {
  const [start, end] = selected ?? domain;
  return (
    <fieldset className="flex flex-wrap items-center gap-3">
      <legend className="sr-only">Filter by reported date</legend>
      <label>
        From{' '}
        <input type="date" value={dateLabel(start)}
          min={dateLabel(domain[0])} max={dateLabel(end - day)}
          onChange={(e) => {
            const value = e.currentTarget.valueAsNumber;
            if (value >= domain[0] && value < end) onChange([value, end]);
          }} />
      </label>
      <label>
        Through{' '}
        <input type="date" value={dateLabel(end - day)}
          min={dateLabel(start)} max={dateLabel(domain[1] - day)}
          onChange={(e) => {
            const value = e.currentTarget.valueAsNumber + day;
            if (value > start && value <= domain[1]) onChange([start, value]);
          }} />
      </label>
      <button type="button" disabled={!selected} onClick={() => onChange(null)}>
        Clear date filter
      </button>
    </fieldset>
  );
}
