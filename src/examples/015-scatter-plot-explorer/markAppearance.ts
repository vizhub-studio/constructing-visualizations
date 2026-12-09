import type { PenguinRow } from './usePenguinsDataset';
import {
  colorValue,
  fadedOpacity,
  hoveredMarkRadius,
  markRadius,
} from './config';

export interface Hover {
  hoveredSpecies: string | null;
  hoveredIndex: number | null;
}

// The hovered mark grows. A species hovered in the legend fades the marks of
// the other species, and a hovered mark fades everything else.
export function markRadiusFor(i: number, { hoveredIndex }: Hover) {
  return i === hoveredIndex ? hoveredMarkRadius : markRadius;
}

export function markOpacityFor(d: PenguinRow, i: number, hover: Hover) {
  const { hoveredSpecies, hoveredIndex } = hover;
  if (hoveredSpecies !== null && colorValue(d) !== hoveredSpecies)
    return fadedOpacity;
  if (hoveredIndex !== null && i !== hoveredIndex) return fadedOpacity;
  return 1;
}
