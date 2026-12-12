import { Marks } from './Marks.tsx';
import { Axes } from './Axes.tsx';
import { bottom, left } from './config.ts';
import type { makeScales } from './makeScales.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';
import { Labels } from './Labels.tsx';

export function RankedLanguagePlot({
  rows,
  scales,
  width,
  height,
}: {
  rows: LanguageCensusRow[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
  width: number;
  height: number;
}) {
  return (
    <>
      <Marks rows={rows} scales={scales} />
      <Axes {...{ scales, left, bottom, height }} />
      <Labels {...{ width, height }} />
    </>
  );
}
