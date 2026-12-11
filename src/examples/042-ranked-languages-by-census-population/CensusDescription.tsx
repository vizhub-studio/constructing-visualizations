import { bothSexes, totalArea } from './census.ts';
import { formatCount } from './config.ts';
import type { selectRankedLanguages } from './selectRankedLanguages.ts';

export function CensusDescription({
  total,
  languages,
}: ReturnType<typeof selectRankedLanguages>) {
  const source = total ?? languages[0];
  const count = total?.population;
  const description =
    count !== undefined && Number.isFinite(count)
      ? `Census total: ${formatCount(count)} persons (not a bar).`
      : 'Census total not reported.';
  return (
    <desc>
      {description}
      {source &&
        ' Source: UNSD Demographic Statistics Database, table 27 · ' +
          `${totalArea} area, ${bothSexes} · ${source.recordType} · ` +
          `${source.reliability} · published ${source.sourceYear}`}
    </desc>
  );
}
