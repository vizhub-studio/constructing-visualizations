import type { Grouping, Measure } from './groupings';
import type { LanguageCensusRow } from './parseLanguageCensusRow';
import { CensusDescription, CensusProblems } from './CensusDetails';
import { chartTitle } from './config';
import { GroupedLanguageMarks } from './GroupedLanguageMarks';
import { Labels } from './Labels';
import { useGroupedLanguageModel } from './useGroupedLanguageModel';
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
  if (!model) return <p>Loading language census…</p>;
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
