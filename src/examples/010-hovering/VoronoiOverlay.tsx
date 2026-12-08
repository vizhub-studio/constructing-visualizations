import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderVoronoiOverlay } from './renderVoronoiOverlay';
import type { CircleDataPoint } from './renderCircles';
import type { Scales } from './useScales';

interface Props {
  data: CircleDataPoint[];
  scales: Scales;
  width: number;
  height: number;
  setHoveredCircleId: (id: number | null) => void;
  showVoronoi: boolean;
}

export function VoronoiOverlay(props: Props) {
  const { data, scales, width, height, setHoveredCircleId, showVoronoi } =
    props;
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!groupRef.current) return;
    renderVoronoiOverlay(select(groupRef.current), {
      data,
      ...scales,
      width,
      height,
      setHoveredCircleId,
      showVoronoi,
    });
  }, [data, scales, width, height, setHoveredCircleId, showVoronoi]);

  return <g ref={groupRef} className="voronoi-overlay" />;
}
