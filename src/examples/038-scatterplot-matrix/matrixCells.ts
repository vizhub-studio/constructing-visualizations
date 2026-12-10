import { extent } from 'd3-array';
import { fields } from './fields.ts';
import type { County, Field } from './countyTypes.ts';

export const isUsable = (field: Field, county: County) =>
  field.valid(field.value(county));

// Pairwise, not listwise: keep a county in panels that have both measures.
export function pairPoints(counties: County[], x: Field, y: Field) {
  return counties.filter(
    (county) => isUsable(x, county) && isUsable(y, county),
  );
}

export function fieldDomain(
  counties: County[],
  field: Field,
): [number, number] | null {
  const [low, high] = extent(counties, (county) =>
    isUsable(field, county) ? field.value(county) : undefined,
  );
  return low === undefined || high === undefined ? null : [low, high];
}

export interface Cell {
  x: Field;
  y: Field;
  i: number;
  j: number;
  points: County[];
}

export function matrixCells(
  counties: County[],
  list: Field[] = fields,
): Cell[] {
  return list.flatMap((y, j) =>
    list.map((x, i) => ({
      x,
      y,
      i,
      j,
      points: i === j ? [] : pairPoints(counties, x, y),
    })),
  );
}
