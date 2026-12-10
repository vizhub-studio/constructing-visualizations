import type { LanguageCensusRow } from './parseLanguageCensusRow';

export interface GroupedCell {
  language: string;
  group: string;
  count: number;
  // The Total language row for the same area and sex.
  denominator: number;
  share: number;
  row: LanguageCensusRow;
}
