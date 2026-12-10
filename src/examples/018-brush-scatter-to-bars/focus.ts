import type { PenguinRow } from './PenguinRow';
import { barColorValue, type SpeciesDatum } from './speciesDatum';
import { colorValue, fadedOpacity } from './config';

export function markOpacity(
  d: PenguinRow,
  isSelected: (row: PenguinRow) => boolean,
  hovered: string | null,
) {
  const inFocus = hovered === null || colorValue(d) === hovered;
  return isSelected(d) && inFocus ? 1 : fadedOpacity;
}

export function barOpacity(
  d: SpeciesDatum,
  hovered: string | null,
  baseOpacity: number,
) {
  const faded = hovered !== null && barColorValue(d) !== hovered;
  return faded ? fadedOpacity : baseOpacity;
}
