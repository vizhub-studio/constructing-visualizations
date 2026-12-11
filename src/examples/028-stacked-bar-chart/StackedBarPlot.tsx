import { Marks } from './Marks.tsx';
import { Axes } from './Axes.tsx';
import type { Model } from './model.ts';
import { margin, type makeScales } from './scales.ts';
import { Labels } from './Labels.tsx';
import { Legend } from './Legend.tsx';

export function StackedBarPlot({
  model,
  scales,
  width,
  height,
}: {
  model: Model;
  scales: ReturnType<typeof makeScales>;
  width: number;
  height: number;
}) {
  const { left, bottom } = margin;
  return (
    <>
      <Marks model={model} scales={scales} />
      <Axes {...{ scales, left, bottom, height }} />
      <Labels width={width} height={height} />
      <Legend keys={model.religionKeys} color={scales.color} width={width} />
    </>
  );
}
