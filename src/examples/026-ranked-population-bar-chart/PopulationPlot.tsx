import { Marks } from './Marks';
import { Axes } from './Axes';
import { useMemo } from 'react';
import { makeScales } from './makeScales';
import { populationMargin } from './margin';
import { Labels } from './Labels';
import type { Population } from './parsePopulation';
interface Props {
  rows: Population[];
  width: number;
  height: number;
}

export function PopulationPlot({ rows, width, height }: Props) {
  const { left, bottom } = populationMargin(width);
  const scales = useMemo(
    () => makeScales(rows, width, height),
    [rows, width, height],
  );
  return (
    <>
      {scales && (
        <>
          <Marks rows={rows} scales={scales} />
          <Axes {...{ scales, left, bottom, height, rows }} />
        </>
      )}
      <Labels width={width} height={height} />
    </>
  );
}
