import type {
  FeatureCollection,
  MultiPolygon,
  Polygon,
  Position,
} from 'geojson';

export type Countries = FeatureCollection<Polygon | MultiPolygon>;

const signedArea = (ring: Position[]) =>
  ring.reduce((sum, p, i) => {
    const q = ring[(i + 1) % ring.length];
    return sum + p[0] * q[1] - q[0] * p[1];
  }, 0);

const orient = (polygon: Position[][]) =>
  polygon.map((ring, i) =>
    signedArea(ring) > 0 === (i === 0) ? ring.slice().reverse() : ring,
  );

export function orientCountries(data: Countries): Countries {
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
