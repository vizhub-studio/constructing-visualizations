// Reviewed in docs/data-reviews/language-census.md and language-composition.md.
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
