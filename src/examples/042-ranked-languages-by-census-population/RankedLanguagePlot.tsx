import { Marks } from './Marks';
import { Axes } from './Axes';
import { bottom, left } from './config';
import type { makeScales } from './makeScales';
import type { LanguageCensusRow } from './parseLanguageCensusRow';
import { Labels } from './Labels';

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
