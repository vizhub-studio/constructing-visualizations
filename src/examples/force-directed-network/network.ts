import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCenter,
  forceCollide,
} from 'd3-force';
import type { CharacterRow, InteractionRow } from './parseRows.ts';
import { networkData } from './networkData.ts';
import type { NetworkNode, NetworkLink } from './networkData.ts';
import { maxRadius, networkScales } from './scales.ts';
export { minRadius, maxRadius, minStroke, maxStroke } from './scales.ts';
export type { NetworkNode, NetworkLink } from './networkData.ts';

const padding = 4;
const charge = -220;
const linkDistanceDivisor = 6;

export function createNetwork(
  characters: CharacterRow[],
  interactions: InteractionRow[],
  width: number,
  height: number,
) {
  const { radius, strokeWidth } = networkScales(characters, interactions);
  const { nodes, links } = networkData(characters, interactions);
  const simulation = forceSimulation(nodes)
    .force(
      'link',
      forceLink<NetworkNode, NetworkLink>(links).distance(
        Math.min(width, height) / linkDistanceDivisor,
      ),
    )
    .force('charge', forceManyBody().strength(charge))
    .force('center', forceCenter(width / 2, height / 2))
    .force(
      'collision',
      forceCollide<NetworkNode>((node) => radius(node.scenes) + padding),
    );
  return { nodes, links, simulation, radius, strokeWidth };
}

export function constrainPosition(value: number, size: number) {
  const inset = maxRadius + padding;
  return Number.isFinite(value)
    ? Math.max(inset, Math.min(size - inset, value))
    : size / 2;
}
