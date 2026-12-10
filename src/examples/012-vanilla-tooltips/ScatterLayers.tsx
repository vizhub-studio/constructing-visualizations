import type { ReactNode } from 'react';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { ariaLabel } from './config';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';

interface Props {
  data: PenguinRow[] | null;
  scales: Scales | null;
  width: number;
  height: number;
  hoveredIndex: number | null;
  // The interaction layer, drawn above the marks and below the axes.
  children: ReactNode;
}

export function ScatterLayers(props: Props) {
  const { data, scales, width, height, hoveredIndex, children } = props;
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      role="group"
      aria-label={ariaLabel}
    >
      <Marks data={data} scales={scales} hoveredIndex={hoveredIndex} />
      {children}
      <Axes scales={scales} height={height} />
      <Labels width={width} height={height} />
    </svg>
  );
}
