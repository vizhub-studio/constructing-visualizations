import { DataStatus } from './DataStatus.tsx';
import { useMemo } from 'react';
import { makeScales } from './makeScales.ts';
import { useDimensions } from './useDimensions.ts';
import { useLanguageCensusDataset } from './useLanguageCensusDataset.ts';
import { selectRankedLanguages } from './selectRankedLanguages.ts';
import { title } from './config.ts';
import { RankedLanguagePlot } from './RankedLanguagePlot.tsx';
import { CensusDescription } from './CensusDescription.tsx';
import { CensusProblems } from './CensusProblems.tsx';

export function RankedLanguagesByCensusPopulation() {
  const { data, error } = useLanguageCensusDataset();
  const { ref, dimensions } = useDimensions();
  const ranked = useMemo(
    () => (data ? selectRankedLanguages(data) : null),
    [data],
  );
  const scales = useMemo(
    () =>
      dimensions &&
      makeScales(ranked?.languages, dimensions.width, dimensions.height),
    [ranked, dimensions],
  );
  return (
    <div ref={ref} className="relative w-full h-full">
      <DataStatus
        data={ranked?.languages ?? null}
        error={error}
        loadingMessage="Loading language census…"
        emptyMessage="No matching census records"
      />
      {!error && ranked?.languages.length && scales && dimensions ? (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={title + ', ranked bars'}
        >
          <CensusDescription {...ranked} />
          <RankedLanguagePlot
            rows={ranked.languages}
            {...{ scales, ...dimensions }}
          />
        </svg>
      ) : null}
      <CensusProblems ranked={ranked} />
    </div>
  );
}
