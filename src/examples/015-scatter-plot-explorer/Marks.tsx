import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks } from './renderMarks';
import { useData } from './DataContext';
import { useInteraction } from './InteractionContext';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';

interface Props {
  data: PenguinRow[];
  scales: Scales;
}

// The marks read their color scale and all interaction state from context, so
// the only props they need are the rows and the scales that position them.
export function Marks({ data, scales }: Props) {
  const { colorScale } = useData();
  const { xColumn, yColumn, hoveredSpecies, hoveredIndex } = useInteraction();
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!ref.current || !colorScale) return;
    renderMarks(select(ref.current), {
      data,
      ...scales,
      colorScale,
      xValue: xColumn.accessor,
      yValue: yColumn.accessor,
      hoveredSpecies,
      hoveredIndex,
    });
  }, [
    data,
    scales,
    colorScale,
    xColumn,
    yColumn,
    hoveredSpecies,
    hoveredIndex,
  ]);

  return <g ref={ref} className="marks" />;
}
