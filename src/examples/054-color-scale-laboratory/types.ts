import type { PaletteId } from './palettes';
import type { ScaleKind } from './scaleKinds';

export type Interval = [number, number];

export interface HighlightEntry {
  value: number;
  color: string;
  element: SVGPathElement;
}

export interface ScaleChoice {
  kind: ScaleKind;
  classCount: number;
  palette: PaletteId;
}
