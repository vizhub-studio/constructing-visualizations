import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';

export interface GroupedCell {
  language: string;
  group: string;
  count: number;
  denominator: number;
  share: number;
  row: LanguageCensusRow;
}
