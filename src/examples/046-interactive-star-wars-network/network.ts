import { max } from 'd3-array';
import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCenter,
  forceCollide,
} from 'd3-force';
import { scaleLinear, scaleSqrt } from 'd3-scale';
import type { CharacterRow, InteractionRow } from './parseRows.ts';
import { networkData } from './networkData.ts';
import type { NetworkNode, NetworkLink } from './networkData.ts';
export type { NetworkNode, NetworkLink } from './networkData.ts';

const maxRadius = 18;
const padding = 4;

export function createNetwork(
  characters: CharacterRow[],
  interactions: InteractionRow[],
  width: number,
  height: number,
) {
  const radius = scaleSqrt()
    .domain([0, max(characters, (row) => row.scenes) ?? 1])
    .range([4, maxRadius]);
  const strokeWidth = scaleLinear()
    .domain([1, max(interactions, (row) => row.scenes) ?? 1])
    .range([1, 6]);
  const { nodes, links } = networkData(characters, interactions);
  const simulation = forceSimulation(nodes)
    .force(
      'link',
      forceLink<NetworkNode, NetworkLink>(links).distance(
        Math.min(width, height) / 6,
      ),
    )
    .force('charge', forceManyBody().strength(-220))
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
