import { bothSexes, totalArea, totalLanguage } from './census.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow';

export function rankLanguages(censusRows: LanguageCensusRow[]) {
  // Order languages by the overall census count, largest first.
  const overall = new Map<string, number>();
  for (const row of censusRows) {
    if (
      row.area === totalArea &&
      row.sex === bothSexes &&
      row.language !== totalLanguage &&
      !overall.has(row.language)
    ) {
      overall.set(row.language, row.population);
    }
  }
  return [...overall.keys()].sort(
    (a, b) =>
      (overall.get(b) ?? -Infinity) - (overall.get(a) ?? -Infinity) ||
      a.localeCompare(b),
  );
}
