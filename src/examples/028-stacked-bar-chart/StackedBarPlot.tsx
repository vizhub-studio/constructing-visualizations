import { Marks } from './Marks';
import { Axes } from './Axes';
import type { Model } from './model';
import { margin, type makeScales } from './scales';
import { Labels } from './Labels';
import { Legend } from './Legend';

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
