import type { ScaleOrdinal } from 'd3-scale';
import { Marks } from './Marks';
import { ScatterAxes } from './ScatterAxes';
import { Labels } from './Labels';
import { BrushOverlay } from './BrushOverlay';
import { scatterTitle } from './config';
import type { DomainRect } from './brushPredicate';
import type { ScatterScales } from './useScatterScales';
import type { PenguinRow } from './usePenguinsDataset';

interface Props {
  data: PenguinRow[];
  scales: ScatterScales;
  colorScale: ScaleOrdinal<string, string>;
  marks: {
    xValue: (row: PenguinRow) => number;
    yValue: (row: PenguinRow) => number;
    isSelected: (row: PenguinRow) => boolean;
    hoveredSpecies: string | null;
  };
  text: { xAxisLabel: string; yAxisLabel: string };
  width: number;
  height: number;
  brushRange: DomainRect | null;
  onBrush: (rect: DomainRect | null) => void;
}

// The layers of the scatter plot, once there is something to draw. The brush
// sits on top so it can capture the pointer drag.
export function ScatterLayers(props: Props) {
  const { data, scales, colorScale, marks, text, width, height } = props;
  const brush = { range: props.brushRange, onBrush: props.onBrush };
  return (
    <>
      <Marks data={data} {...scales} colorScale={colorScale} {...marks} />
      <ScatterAxes scales={scales} height={height} />
      <Labels width={width} height={height} title={scatterTitle} {...text} />
      <BrushOverlay scales={scales} width={width} height={height} {...brush} />
    </>
  );
}
