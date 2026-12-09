import type { PenguinRow } from './usePenguinsDataset';
import { barColorValue, type SpeciesDatum } from './speciesDatum';
import { colorValue, fadedOpacity } from './config';

// A mark is at full strength only when it is inside the selection and, if a
// species is hovered in the bar chart, belongs to that species. Everything
// else takes the faded opacity the bars use, so the views agree on focus.
export function markOpacity(
  d: PenguinRow,
  isSelected: (row: PenguinRow) => boolean,
  hovered: string | null,
) {
  const inFocus = hovered === null || colorValue(d) === hovered;
  return isSelected(d) && inFocus ? 1 : fadedOpacity;
}

// A bar fades when another species is hovered; otherwise it keeps its
// layer's base opacity (faded background, solid selection).
export function barOpacity(
  d: SpeciesDatum,
  hovered: string | null,
  baseOpacity: number,
) {
  const faded = hovered !== null && barColorValue(d) !== hovered;
  return faded ? fadedOpacity : baseOpacity;
}
