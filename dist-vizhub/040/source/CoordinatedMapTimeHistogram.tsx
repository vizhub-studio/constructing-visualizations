import { useCallback, useMemo, useState } from 'react';
import { useStormDataset } from './useStormDataset';
import { useDimensions } from './useDimensions';
import { orientCounties } from './geo';
import { countReports } from './stormCounts';
import { StateMap } from './StateMap';
import { MonthlyHistogram } from './MonthlyHistogram';

const noReports = new Map<string, number>();

export function CoordinatedMapTimeHistogram() {
  const { data, error } = useStormDataset();
  const { ref, dimensions } = useDimensions();
  const [selection, setSelection] = useState<number | null>(null);
  const toggle = useCallback(
    (month: number) =>
      setSelection((current) => (current === month ? null : month)),
    [],
  );
  const model = useMemo(() => {
    if (!data) return null;
    const states = new Map(
      data.counties
        .filter((row) => /^\d{1,5}$/.test(row.GEOID) && row.state.trim())
        .map((row) => [
          row.GEOID.padStart(5, '0').slice(0, 2),
          row.state.trim().toUpperCase(),
        ]),
    );
    return {
      states,
      geometry: orientCounties(data.geometry),
      reports: countReports(data.storms),
    };
  }, [data]);
  const reports = model?.reports;
  const selected =
    reports &&
    (selection === null
      ? reports.total
      : (reports.byMonth.get(selection) ?? 0));
  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 flex gap-2">
        <span>
          NOAA 2024 storm reports by state
          {reports && ` — ${selected} / ${reports.total}`}
        </span>
        <button disabled={!model} onClick={() => setSelection(null)}>
          All months
        </button>
      </header>
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !model || !reports ? (
          <p>Loading storm reports…</p>
        ) : (
          dimensions &&
          dimensions.width >= 180 &&
          dimensions.height >= 240 && (
            <svg
              width={dimensions.width}
              height={dimensions.height}
              role="group"
              aria-label="State storm reports and monthly histogram"
            >
              <StateMap
                geometry={model.geometry}
                states={model.states}
                maximum={reports.maximum}
                width={dimensions.width}
                height={dimensions.height * 0.62}
                counts={
                  selection === null
                    ? reports.byState
                    : (reports.byMonthAndState.get(selection) ?? noReports)
                }
              />
              <MonthlyHistogram
                counts={reports.byMonth}
                selection={selection}
                toggle={toggle}
                width={dimensions.width}
                height={dimensions.height}
                top={dimensions.height * 0.62}
              />
            </svg>
          )
        )}
      </div>
      <p className="text-xs p-2">
        Each county shows its state's report count. The color scale uses the
        full-year maximum. Gray indicates an unmatched state. Boundaries are
        historical.
      </p>
    </main>
  );
}
