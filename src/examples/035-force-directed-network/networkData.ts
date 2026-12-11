import type { SimulationNodeDatum } from 'd3-force';
import type { CharacterRow, InteractionRow } from './parseRows.ts';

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

export function networkData(
  characters: CharacterRow[],
  interactions: InteractionRow[],
) {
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
    if (source && target && source !== target) {
      links.push({ source, target, scenes: row.scenes });
    }
  }
  const connected = new Set(
    links.flatMap((link) => [link.source, link.target]),
  );
  return { nodes: candidates.filter((node) => connected.has(node)), links };
}
