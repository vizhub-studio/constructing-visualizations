import { useMemo, useState } from 'react';
import { useIncidentDataset } from './useIncidentDataset';
import { monthlyTotals } from './dates';
import { IncidentMap } from './IncidentMap';
import { TimeHistogram } from './TimeHistogram';
import { DateControls } from './DateControls';
import type { DateRange } from './types';

export function MigrantDeathsExplorer() {
  const { data, error } = useIncidentDataset();
  const [selected, setSelected] = useState<DateRange | null>(null);
  const bins = useMemo(() => (data ? monthlyTotals(data.incidents) : []), [data]);
  const unlocated = useMemo(() =>
    data?.incidents.filter((row) => !row.coordinates).length ?? 0, [data]);
  if (error) {
    return (
      <p role="alert" className="p-3">
        Could not load the historical snapshot. Run the dataset downloader
        from the course repository and reload.
      </p>
    );
  }
  if (!data) return <p role="status" className="p-3">Loading incidents…</p>;
  const domain: DateRange | null = bins.length
    ? [bins[0].start, bins.at(-1)!.end] : null;
  return (
    <main className="h-full w-full overflow-y-auto p-3">
      <h2 className="font-semibold">Reported migrant deaths and disappearances</h2>
      <IncidentMap {...data} selected={selected} />
      {domain && <>
        <p>Reported dead and missing per month. Brush to filter the map.</p>
        <TimeHistogram bins={bins} selected={selected} onChange={setSelected} />
        <DateControls
          domain={domain} selected={selected} onChange={setSelected}
        />
      </>}
      <p className="mt-2 text-sm">
        IOM Missing Migrants Project, archived October 2019 subset.
        Recorded incidents are not a complete count.
        {' '}{unlocated} records lack usable coordinates and are not mapped.
      </p>
    </main>
  );
}
