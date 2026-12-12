import type { PaletteId } from './palettes';
import type { ScaleKind } from './scaleKinds';

export type Interval = [number, number];

export interface ScaleChoice {
  kind: ScaleKind;
  classCount: number;
  palette: PaletteId;
}
