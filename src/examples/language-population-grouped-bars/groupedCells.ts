import { totalLanguage } from './census.ts';
import type { Grouping } from './groupings.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';

import type { GroupedCell } from './GroupedCell.ts';

export function groupedCells(
  censusRows: LanguageCensusRow[],
  grouping: Grouping,
  languages: string[],
) {
  const find = (area: string, sex: string, language: string) =>
    censusRows.filter(
      (row) =>
        row.area === area && row.sex === sex && row.language === language,
    );

  const cells: GroupedCell[] = [];
  const missing: string[] = [];
  const repeated = new Set<string>();
  for (const group of grouping.groups) {
    const area = grouping.area(group),
      sex = grouping.sex(group);
    const totals = find(area, sex, totalLanguage);
    if (totals.length > 1) repeated.add(group + ' / ' + totalLanguage);
    const denominator =
      totals.length === 1 && totals[0].population > 0
        ? totals[0].population
        : NaN;
    for (const language of languages) {
      const matches = find(area, sex, language);
      if (matches.length > 1) repeated.add(group + ' / ' + language);
      const row = matches[0];
      if (!row || !Number.isFinite(row.population)) {
        missing.push(group + ' / ' + language);
        continue;
      }
      cells.push({
        language,
        group,
        count: row.population,
        denominator,
        share: row.population / denominator,
        row,
      });
    }
  }
  return { cells, missing, repeated: [...repeated].sort() };
}
