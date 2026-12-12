import type { Grouping, Measure } from './groupings.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';
import { CensusDescription, CensusProblems } from './CensusDetails.tsx';
import { chartTitle } from './config.ts';
import { GroupedLanguageMarks } from './GroupedLanguageMarks.tsx';
import { Labels } from './Labels.tsx';
import { useGroupedLanguageModel } from './useGroupedLanguageModel.ts';
export function GroupedLanguagePlot({
  data,
  grouping,
  measure,
  color,
  width,
  height,
}: {
  data: LanguageCensusRow[] | null;
  grouping: Grouping;
  measure: Measure;
  color: (group: string) => string;
  width: number;
  height: number;
}) {
  const { model, cells, scales } = useGroupedLanguageModel(
    data,
    grouping,
    measure,
    width,
    height,
  );
  const title = chartTitle(grouping.label);
  if (!model) return null;
  return (
    <>
      {scales && cells && (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={title}
        >
          <GroupedLanguageMarks
            {...{ cells, scales, measure, color, height }}
          />
          <Labels {...{ title, width, height, measure }} />
          <CensusDescription provenance={model.provenance} />
        </svg>
      )}
      <CensusProblems model={model} />
    </>
  );
}
