import { useMemo, useState, type PointerEvent } from 'react';
import { pointer } from 'd3-selection';
import { makeLookup, type Sample } from './grid';

export function useGridLookup(
  points: Sample[],
  width: number,
  height: number,
  cellSize: number,
) {
  const [cursor, setCursor] = useState<[number, number] | null>(null);
  const lookup = useMemo(
    () => makeLookup(points, width, height, cellSize),
    [points, width, height, cellSize],
  );
  return {
    sample: cursor ? lookup(...cursor) : null,
    onPointerMove: (event: PointerEvent<SVGRectElement>) =>
      setCursor(pointer(event.nativeEvent, event.currentTarget)),
    onPointerLeave: () => setCursor(null),
  };
}
