import { useMemo } from 'react';
import { makeScales } from './makeScales';
import { useDimensions } from './useDimensions';
import { useLanguageCensusDataset } from './useLanguageCensusDataset';
import { selectRankedLanguages } from './selectRankedLanguages';
import { title } from './config';
import { RankedLanguagePlot } from './RankedLanguagePlot';
import { CensusDescription } from './CensusDescription';
import { CensusProblems } from './CensusProblems';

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
      {error && <p role="alert">{error}</p>}
      {!ranked ? (
        <p>Loading language census…</p>
      ) : !ranked.languages.length ? (
        <p>No matching census records</p>
      ) : scales && dimensions ? (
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
