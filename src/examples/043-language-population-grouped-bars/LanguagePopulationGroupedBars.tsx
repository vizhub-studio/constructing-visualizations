import { DataStatus } from './DataStatus.tsx';
import { useMemo, useState } from 'react';
import { scaleOrdinal } from 'd3-scale';
import { Controls } from './Controls.tsx';
import { useDimensions } from './useDimensions.ts';
import { useLanguageCensusDataset } from './useLanguageCensusDataset.ts';
import { groupings, type GroupingKey, type Measure } from './groupings.ts';
import { palette } from './config.ts';
import { GroupedLanguagePlot } from './GroupedLanguagePlot.tsx';

export function LanguagePopulationGroupedBars() {
  const { data, error } = useLanguageCensusDataset();
  const { ref, dimensions } = useDimensions();
  const [groupingKey, setGroupingKey] = useState<GroupingKey>('sex');
  const [measure, setMeasure] = useState<Measure>('count');
  const grouping =
    groupings.find((item) => item.key === groupingKey) ?? groupings[0];
  const color = useMemo(
    () => scaleOrdinal<string, string>().domain(grouping.groups).range(palette),
    [grouping],
  );
  return (
    <main className="flex flex-col w-full h-full">
      <Controls
        {...{
          groupingKey,
          setGroupingKey,
          measure,
          setMeasure,
          grouping,
          color,
        }}
      />
      <div ref={ref} className="relative flex-1 min-h-0">
        <DataStatus
          data={data}
          error={error}
          loadingMessage="Loading language census…"
          emptyMessage="No matching census records"
        />
        {!error && data?.length && dimensions ? (
          <GroupedLanguagePlot
            {...dimensions}
            {...{ data, grouping, measure, color }}
          />
        ) : null}
      </div>
    </main>
  );
}
