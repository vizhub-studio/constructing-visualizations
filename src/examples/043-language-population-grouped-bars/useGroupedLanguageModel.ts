import { useMemo } from 'react';
import { groupedBars, measureValue } from './groupedBars';
import type { Grouping, Measure } from './groupings';
import type { LanguageCensusRow } from './parseLanguageCensusRow';
import { makeScales } from './makeScales';

export function useGroupedLanguageModel(
  data: LanguageCensusRow[] | null,
  grouping: Grouping,
  measure: Measure,
  width: number,
  height: number,
) {
  const model = useMemo(
    () => (data ? groupedBars(data, grouping) : null),
    [data, grouping],
  );
  const cells = useMemo(
    () =>
      model?.cells.filter((cell) =>
        Number.isFinite(measureValue(cell, measure)),
      ) ?? null,
    [model, measure],
  );
  const scales = useMemo(
    () => makeScales(model, cells, measure, width, height),
    [model, cells, measure, width, height],
  );
  return { model, cells, scales };
}
