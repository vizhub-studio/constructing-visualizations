import type { NetworkLink, NetworkNode } from './networkData.ts';

export function buildAdjacency(nodes: NetworkNode[], links: NetworkLink[]) {
  const adjacency = new Map<string, Map<string, number>>();
  for (const { id } of nodes) adjacency.set(id, new Map());
  for (const { source, target, scenes } of links) {
    adjacency.get(source.id)?.set(target.id, scenes);
    adjacency.get(target.id)?.set(source.id, scenes);
  }
  return adjacency;
}

export function neighborStats(neighbors: Map<string, number>) {
  return {
    degree: neighbors.size,
    weightedDegree: [...neighbors.values()].reduce((a, b) => a + b, 0),
  };
}

export function nodeLabel(node: NetworkNode, neighbors: Map<string, number>) {
  const { degree, weightedDegree } = neighborStats(neighbors);
  return (
    node.id +
    ': ' +
    node.scenes +
    ' scenes; ' +
    degree +
    ' neighbors; ' +
    weightedDegree +
    ' total shared scenes'
  );
}
