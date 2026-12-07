import type { LanguageCensusRow } from './languageCensus';

// The N7 gate (docs/data-reviews/language-composition.md) passes for this census only.
export interface CensusSelection {
  country: string;
  year: number;
}

export const census: CensusSelection = { country: 'Åland Islands', year: 2020 };
export const totalLanguage = 'Total';
export const residualLanguage = 'Other';
export const totalArea = 'Total';
export const bothSexes = 'Both Sexes';

export type GroupingKey = 'sex' | 'residence';
export type Measure = 'count' | 'share';

export interface Grouping {
  key: GroupingKey;
  label: string;
  groups: string[];
  area: (group: string) => string;
  sex: (group: string) => string;
}

// Each grouping holds the other dimension at its total, so groups are
// components of one total and never sit beside that total.
export const groupings: Grouping[] = [
  {
    key: 'sex',
    label: 'Sex, all residences',
    groups: ['Male', 'Female'],
    area: () => totalArea,
    sex: (group) => group,
  },
  {
    key: 'residence',
    label: 'Residence, both sexes',
    groups: ['Urban', 'Rural'],
    area: (group) => group,
    sex: () => bothSexes,
  },
];

export const languageLabel = (name: string) =>
  name === residualLanguage ? 'Other (residual category)' : name;

export interface GroupedCell {
  language: string;
  group: string;
  count: number;
  // The Total language row for the same area and sex.
  denominator: number;
  share: number;
  row: LanguageCensusRow;
}

export interface GroupedBars {
  languages: string[];
  groups: string[];
  cells: GroupedCell[];
  missing: string[];
  repeated: string[];
  provenance: LanguageCensusRow | null;
}

export const measureValue = (cell: GroupedCell, measure: Measure) =>
  measure === 'count' ? cell.count : cell.share;

export function groupedBars(
  rows: LanguageCensusRow[],
  grouping: Grouping,
  selection: CensusSelection = census,
): GroupedBars {
  const censusRows = rows.filter(
    (row) => row.country === selection.country && row.year === selection.year,
  );
  const find = (area: string, sex: string, language: string) =>
    censusRows.filter(
      (row) =>
        row.area === area && row.sex === sex && row.language === language,
    );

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
  const languages = [...overall.keys()].sort(
    (a, b) =>
      (overall.get(b) ?? -Infinity) - (overall.get(a) ?? -Infinity) ||
      a.localeCompare(b),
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
  return {
    languages,
    groups: grouping.groups,
    cells,
    missing,
    repeated: [...repeated].sort(),
    provenance: cells[0]?.row ?? null,
  };
}
