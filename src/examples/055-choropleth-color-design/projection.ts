import { geoAlbersUsa, geoPath } from 'd3-geo';
import type { Counties } from './geo';

const padding = 8;
export function makePath(
  geometry: Counties | null,
  width: number,
  height: number,
) {
  if (
    !geometry?.features.length ||
    width <= 2 * padding ||
    height <= 2 * padding
  )
    return null;
  return geoPath(
    geoAlbersUsa().fitExtent(
      [
        [padding, padding],
        [width - padding, height - padding],
      ],
      geometry,
    ),
  );
}
