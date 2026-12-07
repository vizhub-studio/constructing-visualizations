import { max } from 'd3-array';
import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCenter,
  forceCollide,
  type SimulationNodeDatum,
} from 'd3-force';
import { scaleLinear, scaleSqrt } from 'd3-scale';
import type { CharacterRow, InteractionRow } from './starWarsNetwork';

export interface NetworkNode extends SimulationNodeDatum {
  id: string;
  scenes: number;
  x: number;
  y: number;
}
export interface NetworkLink {
  source: NetworkNode;
  target: NetworkNode;
  scenes: number;
}
export const minRadius = 4;
export const maxRadius = 18;
export const minStroke = 1;
export const maxStroke = 6;
const padding = 4;
const charge = -220;
const linkDistanceDivisor = 6;

export function createNetwork(
  characters: CharacterRow[],
  interactions: InteractionRow[],
  width: number,
  height: number,
) {
  // Circle area, not radius, is proportional to scenes.
  const radius = scaleSqrt()
    .domain([0, max(characters, (row) => row.scenes) ?? 1])
    .range([minRadius, maxRadius]);
  const strokeWidth = scaleLinear()
    .domain([1, max(interactions, (row) => row.scenes) ?? 1])
    .range([minStroke, maxStroke]);
  // NaN lets D3 initialize positions on its deterministic phyllotaxis spiral.
  const candidates: NetworkNode[] = characters.map((row) => ({
    id: row.name,
    scenes: row.scenes,
    x: NaN,
    y: NaN,
  }));
  const byId = new Map(candidates.map((node) => [node.id, node]));
  const links: NetworkLink[] = [];
  for (const row of interactions) {
    const source = byId.get(row.source),
      target = byId.get(row.target);
    if (source && target && source !== target)
      links.push({ source, target, scenes: row.scenes });
  }
  const connected = new Set(
    links.flatMap((link) => [link.source, link.target]),
  );
  const nodes = candidates.filter((node) => connected.has(node));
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
