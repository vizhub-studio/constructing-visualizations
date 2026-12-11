// N9: 035 Star Wars Episode IV network, against docs/data-reviews/star-wars.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
import { episode, episodeGraph, pairKey } from '../../src/examples/035-force-directed-network/starWarsNetwork.ts';
import { parseCharacterRow, parseInteractionRow } from '../../src/examples/035-force-directed-network/parseRows.ts';
import { constrainPosition, createNetwork, maxRadius, maxStroke, minRadius, minStroke } from '../../src/examples/035-force-directed-network/network.ts';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const characters = csvParse(await read('public/datasets/starwars-social-network/starwars_nodes.csv'), parseCharacterRow);
const interactions = csvParse(await read('public/datasets/starwars-social-network/starwars_edges.csv'), parseInteractionRow);
const graph = episodeGraph(characters, interactions);

test('snapshot matches the review: 298 node rows and 1,013 edge rows', () => {
  assert.equal(characters.length, 298);
  assert.equal(interactions.length, 1013);
});

test('Episode IV has 22 characters and 60 valid undirected links', () => {
  assert.equal(episode, '4');
  assert.equal(graph.characters.length, 22);
  assert.equal(graph.interactions.length, 60);
  assert.deepEqual(graph.problems, []);
  assert.equal(new Set(graph.characters.map(row => row.name)).size, 22);
  assert.equal(new Set(graph.interactions.map(row => pairKey(row.source, row.target))).size, 60);
});

test('weights are positive integers from 1 to 26 shared scenes', () => {
  const weights = graph.interactions.map(row => row.scenes);
  assert.ok(weights.every(Number.isInteger));
  assert.equal(Math.min(...weights), 1);
  assert.equal(Math.max(...weights), 26);
  assert.ok(graph.characters.every(row => Number.isFinite(row.scenes) && row.scenes > 0));
});

test('only the episode 4 partition is used, never the aggregate', () => {
  assert.ok(graph.characters.every(row => row.episode === '4'));
  assert.ok(graph.interactions.every(row => row.episode === '4'));
  const all = episodeGraph(characters, interactions, 'all');
  assert.equal(all.characters.length, 112);
  assert.equal(all.interactions.length, 450);
});

test('every partition in the review is structurally valid', () => {
  const expected = { 1: [38, 135], 2: [33, 101], 3: [25, 65], 4: [22, 60], 5: [21, 55], 6: [20, 55], 7: [27, 92], all: [112, 450] };
  for (const [name, [nodes, edges]] of Object.entries(expected)) {
    const partition = episodeGraph(characters, interactions, name);
    assert.deepEqual([partition.characters.length, partition.interactions.length], [nodes, edges], name);
    assert.deepEqual(partition.problems, [], name);
  }
});

test('the force layout builds every link and settles inside the frame', () => {
  const width = 800, height = 600;
  const network = createNetwork(graph.characters, graph.interactions, width, height);
  network.simulation.stop();
  assert.equal(graph.characters.length, 22);
  assert.equal(network.nodes.length, 21);
  assert.deepEqual(new Set(network.nodes), new Set(network.links.flatMap(link => [link.source, link.target])));
  assert.equal(network.links.length, 60);
  network.simulation.tick(300);
  for (const node of network.nodes) {
    assert.ok(Number.isFinite(node.x) && Number.isFinite(node.y), node.id);
    const x = constrainPosition(node.x, width), y = constrainPosition(node.y, height);
    assert.ok(x >= maxRadius && x <= width - maxRadius && y >= maxRadius && y <= height - maxRadius, node.id);
  }
  const most = Math.max(...graph.characters.map(row => row.scenes));
  assert.equal(network.radius(most), maxRadius);
  assert.ok(network.radius(1) >= minRadius && network.radius(1) < maxRadius);
  assert.equal(network.strokeWidth(1), minStroke);
  assert.equal(network.strokeWidth(26), maxStroke);
});

const character = (name, value = '3') => parseCharacterRow({ episode: 'x', name, value, colour: '#000' });
const interaction = (source, target, value = '1') => parseInteractionRow({ episode: 'x', source, target, value });

test('synthetic: missing endpoints, self-links, repeated pairs and bad weights are reported', () => {
  const result = episodeGraph(
    [character('A'), character('B'), character('B')],
    [interaction('A', 'B'), interaction('B', 'A'), interaction('A', 'A'), interaction('A', 'C'), interaction('A', 'B', '0.5')],
    'x',
  );
  assert.ok(result.problems.includes('Repeated character B'));
  assert.ok(result.problems.includes('Repeated pair B–A'));
  assert.ok(result.problems.includes('Self-link A'));
  assert.ok(result.problems.includes('Missing endpoint A–C'));
  assert.ok(result.problems.includes('Invalid weight A–B'));
  const network = createNetwork(result.characters, result.interactions, 400, 300);
  network.simulation.stop();
  assert.ok(network.links.every(link => link.source !== link.target), 'self-links are not drawn');
});

test('manifest, credit and labels', async () => {
  const manifest = JSON.parse(await read('src/examples/035-force-directed-network/datasets.json'));
  assert.deepEqual(manifest, [
    'datasets/starwars-social-network/starwars_nodes.csv',
    'datasets/starwars-social-network/starwars_edges.csv',
    'datasets/starwars-social-network/LICENSE.md',
  ]);
  const source = await read('src/examples/035-force-directed-network/NetworkCredit.tsx');
  assert.match(source, /Evelina Gabasova/);
  assert.match(source, /10\.5281\/zenodo\.1411479/);
  assert.match(source, /creativecommons\.org\/licenses\/by\/3\.0/);
  assert.match(source, /adapted from JSON to CSV/);
  assert.doesNotMatch(source, /Synthetic/);
});
