import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderVoronoiOverlay } from './renderVoronoiOverlay';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';

interface Props {
  data: PenguinRow[] | null;
  scales: Scales | null;
  width: number;
  height: number;
  setHoveredIndex: (index: number | null) => void;
  showVoronoi: boolean;
}

export function VoronoiOverlay(props: Props) {
  const { data, scales, width, height, setHoveredIndex, showVoronoi } = props;
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    if (!data || !scales) {
      select(ref.current).selectAll('path').remove();
      return;
    }
    return renderVoronoiOverlay(select(ref.current), {
      data,
      ...scales,
      width,
      height,
      setHoveredIndex,
      showVoronoi,
    });
  }, [data, scales, width, height, setHoveredIndex, showVoronoi]);

  return <g ref={ref} className="voronoi-overlay" />;
}
