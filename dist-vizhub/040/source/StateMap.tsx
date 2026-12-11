import { useEffect, useMemo, useRef } from 'react';
import { geoAlbersUsa, geoPath } from 'd3-geo';
import { scaleSequential } from 'd3-scale';
import { select } from 'd3-selection';
import { countyId, type Counties, type CountyFeature } from './geo';

interface Props {
  geometry: Counties;
  states: Map<string, string>;
  counts: ReadonlyMap<string, number>;
  maximum: number;
  width: number;
  height: number;
}

export function StateMap({
  geometry,
  states,
  counts,
  maximum,
  width,
  height,
}: Props) {
  const marks = useRef<SVGGElement>(null);
  const path = useMemo(
    () =>
      geoPath(
        geoAlbersUsa().fitExtent(
          [
            [8, 8],
            [width - 8, height - 8],
          ],
          geometry,
        ),
      ),
    [geometry, width, height],
  );
  const color = useMemo(
    () =>
      scaleSequential((t: number) => `hsl(210,70%,${95 - 60 * t}%)`).domain([
        0,
        maximum,
      ]),
    [maximum],
  );
  useEffect(() => {
    if (!marks.current) return;
    select(marks.current)
      .selectAll<SVGPathElement, CountyFeature>('path')
      .data(geometry.features, countyId)
      .join('path')
      .attr('d', path)
      .attr('stroke', 'white')
      .attr('stroke-width', 0.15);
  }, [geometry, path]);
  useEffect(() => {
    if (!marks.current) return;
    const paths = select(marks.current).selectAll<
      SVGPathElement,
      CountyFeature
    >('path');
    const state = (feature: CountyFeature) =>
      states.get(countyId(feature).slice(0, 2));
    paths
      .attr('fill', (feature) => {
        const name = state(feature);
        return name ? color(counts.get(name) ?? 0) : '#ccc';
      })
      .selectAll('title')
      .data((feature) => {
        const name = state(feature);
        return [
          name
            ? name + ': ' + (counts.get(name) ?? 0) + ' reports'
            : 'Unmatched state',
        ];
      })
      .join('title')
      .text((label) => label);
  }, [geometry, states, counts, color]);
  return <g ref={marks} />;
}
