import type { Dimensions } from './useDimensions';
import { left, right, top, bottom } from './config';
import { useMemo, useState, type PointerEvent } from 'react';
import { pointer } from 'd3-selection';
import { makeLookup, type Sample } from './grid';

export function useGridLookup(
  points: Sample[],
  dimensions: Dimensions | null,
  cellSize: number,
) {
  const [cursor, setCursor] = useState<[number, number] | null>(null);
  const lookup = useMemo(
    () => {
      if (!dimensions) return null;
      const { width, height } = dimensions;
      return makeLookup(
        points,
        width - left - right,
        height - top - bottom,
        cellSize,
      );
    },
    [points, dimensions, cellSize],
  );
  return {
    sample: cursor && lookup ? lookup(...cursor) : null,
    onPointerMove: (event: PointerEvent<SVGRectElement>) =>
      setCursor(pointer(event.nativeEvent, event.currentTarget)),
    onPointerLeave: () => setCursor(null),
  };
}
