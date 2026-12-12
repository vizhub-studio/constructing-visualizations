import type { Cell } from './countyIndicators';

export type Window = {
  i: number;
  j: number;
  bounds: [[number, number], [number, number]];
};

export function selectedCountyIds(cells: Cell[], active: Window | null) {
  if (!active) return null;
  const source = cells.find((c) => c.i === active.i && c.j === active.j);
  if (!source) return null;
  const [[left, low], [right, high]] = active.bounds;
  return new Set(
    source.points
      .filter((row) => {
        const a = source.x.value(row),
          b = source.y.value(row);
        return a >= left && a <= right && b >= low && b <= high;
      })
      .map((row) => row.fips),
  );
}

export function changedIds(before: Set<string>, after: Set<string>) {
  return {
    removed: [...before].filter((id) => !after.has(id)),
    added: [...after].filter((id) => !before.has(id)),
  };
}
