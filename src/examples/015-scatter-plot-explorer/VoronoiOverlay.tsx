import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderVoronoiOverlay } from './renderVoronoiOverlay';
import { useInteraction } from './InteractionContext';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';

interface Props {
  data: PenguinRow[];
  scales: Scales;
  width: number;
  height: number;
}

// The overlay reads the active encodings, the tooltip setter, and the Voronoi
// visibility from context, so it only needs the rows and geometry as props.
export function VoronoiOverlay({ data, scales, width, height }: Props) {
  const { xColumn, yColumn, setTooltip, showVoronoi } = useInteraction();
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return renderVoronoiOverlay(select(ref.current), {
      data,
      ...scales,
      xValue: xColumn.accessor,
      yValue: yColumn.accessor,
      width,
      height,
      setTooltip,
      showVoronoi,
    });
  }, [data, scales, xColumn, yColumn, width, height, setTooltip, showVoronoi]);

  return <g ref={ref} className="voronoi-overlay" />;
}
