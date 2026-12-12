import { extent } from 'd3-array';
import { scaleUtc, scaleLinear } from 'd3-scale';
import type { MacroRow } from './parseMacroRow';
import { series } from './config';
import { date } from './datedRows';

export const margin = { top: 60, right: 20, bottom: 60, left: 85 };
const { left, right, top, bottom } = margin;
export function makeScales(rows: MacroRow[], width: number, height: number) {
  const [first, last] = extent(rows, date);
  const [minimum, maximum] = extent(
    series.flatMap((item) => rows.map(item.value)).filter(Number.isFinite),
  );
  if (
    !first ||
    !last ||
    minimum === undefined ||
    maximum === undefined ||
    width <= left + right ||
    height <= top + bottom
  )
    return null;
  return {
    x: scaleUtc()
      .domain([first, last])
      .range([left, width - right]),
    y: scaleLinear()
      .domain([Math.min(0, minimum), maximum])
      .nice()
      .range([height - bottom, top]),
  };
}

export type Scales = NonNullable<ReturnType<typeof makeScales>>;
