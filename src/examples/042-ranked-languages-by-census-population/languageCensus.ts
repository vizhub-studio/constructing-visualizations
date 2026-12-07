// Reviewed in docs/data-reviews/language-census.md.
export interface LanguageCensusRow {
  country: string;
  year: number;
  area: string;
  sex: string;
  language: string;
  population: number;
  recordType: string;
  reliability: string;
  sourceYear: number;
  rawValue: string;
  footnotes: string;
  sourceMetadata: string;
}

const number = (text: string | undefined) =>
  text?.trim() ? Number(text) : NaN;

// Missing counts stay NaN; they are never treated as zero.
export function parseLanguageCensusRow(
  row: Record<string, string>,
): LanguageCensusRow {
  return {
    country: row.country,
    year: number(row.year),
    area: row.area,
    sex: row.sex,
    language: row.language,
    population: number(row.population),
    recordType: row.recordType,
    reliability: row.reliability,
    sourceYear: number(row.sourceYear),
    rawValue: row.rawValue,
    footnotes: row.footnotes,
    sourceMetadata: row.sourceMetadata,
  };
}

export interface CensusSlice {
  country: string;
  year: number;
  area: string;
  sex: string;
}

export const census: CensusSlice = {
  country: 'Åland Islands',
  year: 2020,
  area: 'Total',
  sex: 'Both Sexes',
};
export const totalLanguage = 'Total';
export const residualLanguage = 'Other';

export const population = (row: LanguageCensusRow) => row.population;
export const language = (row: LanguageCensusRow) => row.language;
export const languageLabel = (name: string) =>
  name === residualLanguage ? 'Other (residual category)' : name;

export interface RankedLanguages {
  // Language categories with a count, largest first. Never includes the total.
  languages: LanguageCensusRow[];
  // The census total, shown separately rather than as a bar.
  total: LanguageCensusRow | null;
  // Categories whose count is missing; listed, not drawn as zero.
  missing: string[];
  // Categories observed more than once in the slice.
  repeated: string[];
}

export function selectRankedLanguages(
  rows: LanguageCensusRow[],
  slice: CensusSlice = census,
): RankedLanguages {
  const filteredData = rows.filter(
    (row) =>
      row.country === slice.country &&
      row.year === slice.year &&
      row.area === slice.area &&
      row.sex === slice.sex,
  );
  const counts = new Map<string, number>();
  for (const row of filteredData)
    counts.set(row.language, (counts.get(row.language) ?? 0) + 1);
  const repeated = [...counts]
    .filter(([, count]) => count > 1)
    .map(([name]) => name)
    .sort();
  const total =
    filteredData.find((row) => row.language === totalLanguage) ?? null;
  const parts = filteredData.filter((row) => row.language !== totalLanguage);
  const missing = parts
    .filter((row) => !Number.isFinite(population(row)))
    .map(language)
    .sort();
  const languages = parts
    .filter((row) => Number.isFinite(population(row)))
    .sort(
      (a, b) =>
        population(b) - population(a) || language(a).localeCompare(language(b)),
    );
  return { languages, total, missing, repeated };
}
