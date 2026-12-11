import { useMemo } from 'react';
import { groupedBars, measureValue } from './groupedBars.ts';
import type { Grouping, Measure } from './groupings.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';
import { makeScales } from './makeScales.ts';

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
