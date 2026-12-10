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
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const ranked = useMemo(
    () => (data ? selectRankedLanguages(data) : null),
    [data],
  );
  const scales = useMemo(
    () => makeScales(ranked?.languages, width, height),
    [ranked, width, height],
  );
  if (error) return <p role="alert">{error}</p>;
  return (
    <div ref={ref} className="relative w-full h-full">
      {!ranked ? (
        <p>Loading language census…</p>
      ) : !ranked.languages.length ? (
        <p>No matching census records</p>
      ) : scales ? (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={title + ', ranked bars'}
        >
          <CensusDescription {...ranked} />
          <RankedLanguagePlot
            rows={ranked.languages}
            {...{ scales, width, height }}
          />
        </svg>
      ) : null}
      <CensusProblems ranked={ranked} />
    </div>
  );
}
