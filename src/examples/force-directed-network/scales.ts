import { max } from 'd3-array';
import { scaleLinear, scaleSqrt } from 'd3-scale';
import type { CharacterRow, InteractionRow } from './parseRows.ts';

export const minRadius = 4;
export const maxRadius = 18;
export const minStroke = 1;
export const maxStroke = 6;

export function networkScales(
  characters: CharacterRow[],
  interactions: InteractionRow[],
) {
  const radius = scaleSqrt()
    .domain([0, max(characters, (row) => row.scenes) ?? 1])
    .range([minRadius, maxRadius]);
  const strokeWidth = scaleLinear()
    .domain([1, max(interactions, (row) => row.scenes) ?? 1])
    .range([minStroke, maxStroke]);
  return { radius, strokeWidth };
}
