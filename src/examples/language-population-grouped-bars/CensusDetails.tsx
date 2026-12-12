import type { GroupedBars } from './groupedBars.ts';

export function CensusDescription({
  provenance,
}: Pick<GroupedBars, 'provenance'>) {
  return (
    <desc>
      Totals are never drawn as bars. Shares use the same-group census total.
      {provenance &&
        ' Source: UNSD Demographic Statistics Database, table 27 · ' +
          `${provenance.recordType} · ${provenance.reliability} · ` +
          `published ${provenance.sourceYear}`}
    </desc>
  );
}

export function CensusProblems({ model }: { model: GroupedBars | null }) {
  const problems = model
    ? [
        ...model.repeated.map((item) => `Repeated observations: ${item}`),
        ...model.missing.map(
          (item) => `Missing count: ${item} (not drawn as zero)`,
        ),
      ]
    : [];
  return problems.length > 0 ? (
    <p role="alert" className="absolute top-0 left-2 text-xs">
      {problems.join('; ')}
    </p>
  ) : null;
}
