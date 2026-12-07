import type {
  FeatureCollection,
  Feature,
  Polygon,
  MultiPolygon,
  Position,
} from 'geojson';
export type CountyFeature = Feature<Polygon | MultiPolygon>;
export type Counties = FeatureCollection<Polygon | MultiPolygon>;

// D3's spherical convention uses clockwise exteriors for small polygons.
const signedArea = (ring: Position[]) =>
  ring.reduce((sum, p, i) => {
    const q = ring[(i + 1) % ring.length];
    return sum + p[0] * q[1] - q[0] * p[1];
  }, 0);
const orient = (polygon: Position[][]) =>
  polygon.map((ring, i) =>
    signedArea(ring) > 0 === (i === 0) ? ring.slice().reverse() : ring,
  );
export function orientCounties(data: Counties): Counties {
  return {
    ...data,
    features: data.features.map((f) => ({
      ...f,
      geometry:
        f.geometry.type === 'Polygon'
          ? { ...f.geometry, coordinates: orient(f.geometry.coordinates) }
          : { ...f.geometry, coordinates: f.geometry.coordinates.map(orient) },
    })),
  };
}
export const countyId = (f: CountyFeature) =>
  String(f.id ?? '').padStart(5, '0');
