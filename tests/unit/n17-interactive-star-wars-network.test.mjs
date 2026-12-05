import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { csvParse } from 'd3-dsv';
import { parseCharacterRow, parseInteractionRow } from '../../src/examples/046-interactive-star-wars-network/parseRows.ts';
import { episodeGraph } from '../../src/examples/046-interactive-star-wars-network/starWarsNetwork.ts';
import { networkData } from '../../src/examples/046-interactive-star-wars-network/networkData.ts';
import { buildAdjacency, neighborStats } from '../../src/examples/046-interactive-star-wars-network/adjacency.ts';

test('Episode IV network excludes isolates and has symmetric weighted adjacency', () => {
  const base = 'public/datasets/starwars-social-network/';
  const chars = csvParse(readFileSync(base + 'starwars_nodes.csv', 'utf8'), parseCharacterRow);
  const interactions = csvParse(readFileSync(base + 'starwars_edges.csv', 'utf8'), parseInteractionRow);
  const graph = episodeGraph(chars, interactions);
  assert.deepEqual(graph.problems, []);
  const { nodes, links } = networkData(graph.characters, graph.interactions);
  const adjacency = buildAdjacency(nodes, links);
  assert.equal(nodes.length, 21);
  assert.equal(links.length, 60);
  assert.equal(adjacency.size, 21);
  for (const [id, neighbors] of adjacency) {
    assert.ok(neighbors.size > 0);
    for (const [neighbor, weight] of neighbors) {
      assert.equal(adjacency.get(neighbor).get(id), weight);
    }
    const incident = links.filter(link => link.source.id === id || link.target.id === id);
    assert.deepEqual(neighborStats(neighbors), {
      degree: incident.length,
      weightedDegree: incident.reduce((total, link) => total + link.scenes, 0),
    });
  }
  assert.equal([...adjacency.values()].reduce((n, m) => n + m.size, 0), 120);
});
