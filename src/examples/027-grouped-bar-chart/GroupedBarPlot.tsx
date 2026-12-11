import { Marks } from './Marks';
import { Axes } from './Axes';
import { useMemo } from 'react';
import type { Model } from './model';
import { makeScales, margin } from './scales';
import { Labels } from './Labels';
const { left, right, top, bottom } = margin;

interface Props {
  model: Model;
  width: number;
  height: number;
}

export function GroupedBarPlot({ model, width, height }: Props) {
  const scales = useMemo(() =>
    width > left + right && height > top + bottom
      ? makeScales(model, width, height) : null,
    [model, width, height],
  );
  if (!scales) return null;
  return (
    <>
      <Marks model={model} scales={scales} />
      <Axes {...{ scales, left, bottom, height }} />
      <Labels {...{ width, height, model, scales }} />
    </>
  );
}
