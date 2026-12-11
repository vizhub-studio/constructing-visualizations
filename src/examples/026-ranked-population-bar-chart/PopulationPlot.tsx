import { Marks } from './Marks.tsx';
import { Axes } from './Axes.tsx';
import { useMemo } from 'react';
import { makeScales } from './makeScales.ts';
import { populationMargin } from './margin.ts';
import { Labels } from './Labels.tsx';
import type { Population } from './parsePopulation.ts';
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
