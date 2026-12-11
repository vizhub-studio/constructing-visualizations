import type { selectRankedLanguages } from './selectRankedLanguages.ts';

export function CensusProblems({
  ranked,
}: {
  ranked: ReturnType<typeof selectRankedLanguages> | null;
}) {
  const problems = ranked
    ? [
        ...ranked.repeated.map((item) => `Repeated observations for ${item}`),
        ...ranked.missing.map(
          (item) => `Missing count for ${item} (not drawn as zero)`,
        ),
      ]
    : [];
  return problems.length > 0 ? (
    <p role="alert" className="absolute top-0 left-2 text-xs">
      {problems.join('; ')}
    </p>
  ) : null;
}
