import { census, type CensusSelection } from './census.ts';
import { groupedCells } from './groupedCells.ts';
import type { GroupedCell } from './GroupedCell.ts';
import type { Grouping, Measure } from './groupings.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';
import { rankLanguages } from './rankLanguages.ts';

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
  const languages = rankLanguages(censusRows);
  const result = groupedCells(censusRows, grouping, languages);
  return {
    languages,
    groups: grouping.groups,
    ...result,
    provenance: result.cells[0]?.row ?? null,
  };
}
