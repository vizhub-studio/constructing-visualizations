import { geoAlbersUsa, geoPath } from 'd3-geo';
const padding = 8;
export function makePath(geometry, width, height) {
    if (!geometry?.features.length ||
        width <= 2 * padding ||
        height <= 2 * padding)
        return null;
    return geoPath(geoAlbersUsa().fitExtent([
        [padding, padding],
        [width - padding, height - padding],
    ], geometry));
}
