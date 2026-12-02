import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide, type SimulationNodeDatum } from 'd3-force';

export interface NetworkNode extends SimulationNodeDatum { id: string; x: number; y: number }
export interface NetworkLink { source: NetworkNode; target: NetworkNode }
export const radius = 15;
const padding = 5;
const charge = -150;
const linkDistanceDivisor = 5;
const edges = [
  ['A','B'], ['A','C'], ['B','D'], ['C','D'], ['C','E'], ['D','F'],
  ['E','G'], ['F','H'], ['G','I'], ['H','I'], ['I','J'],
];

export function createNetwork(width: number, height: number) {
  // NaN lets D3 initialize positions on its deterministic phyllotaxis spiral.
  const nodes: NetworkNode[] = Array.from({ length: 10 }, (_, i) => ({
    id: String.fromCharCode(65 + i), x: NaN, y: NaN,
  }));
  const byId = new Map(nodes.map(node => [node.id, node]));
  const links = edges.map(([a,b]) => {
    const source = byId.get(a), target = byId.get(b);
    if (!source || !target) throw new Error('Unknown network endpoint');
    return { source, target };
  });
  const simulation = forceSimulation(nodes)
    .force('link', forceLink<NetworkNode, NetworkLink>(links).distance(Math.min(width,height) / linkDistanceDivisor))
    .force('charge', forceManyBody().strength(charge))
    .force('center', forceCenter(width / 2, height / 2))
    .force('collision', forceCollide(radius + padding));
  return { nodes, links, simulation };
}

export function constrainPosition(value: number, size: number) {
  const inset = radius + padding;
  return Number.isFinite(value) ? Math.max(inset, Math.min(size - inset, value)) : size / 2;
}
