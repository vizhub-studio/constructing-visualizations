// Reviewed in docs/data-reviews/star-wars.md. Character IDs are episode-scoped:
// never combine a film partition with the aggregate `all` partition.
export interface CharacterRow {
  episode: string;
  name: string;
  // Scenes the character appears in.
  scenes: number;
  colour: string;
}

export interface InteractionRow {
  episode: string;
  source: string;
  target: string;
  // Scenes the two characters share; edge order is arbitrary.
  scenes: number;
}

const number = (text: string | undefined) =>
  text?.trim() ? Number(text) : NaN;

export function parseCharacterRow(row: Record<string, string>): CharacterRow {
  return {
    episode: row.episode,
    name: row.name,
    scenes: number(row.value),
    colour: row.colour,
  };
}

export function parseInteractionRow(
  row: Record<string, string>,
): InteractionRow {
  return {
    episode: row.episode,
    source: row.source,
    target: row.target,
    scenes: number(row.value),
  };
}

export const episode = '4';
export const episodeLabel = 'Episode IV';

export interface EpisodeGraph {
  characters: CharacterRow[];
  interactions: InteractionRow[];
  problems: string[];
}

export const pairKey = (a: string, b: string) =>
  a < b ? a + '|' + b : b + '|' + a;

export function episodeGraph(
  characters: CharacterRow[],
  interactions: InteractionRow[],
  selected = episode,
): EpisodeGraph {
  const nodes = characters.filter((row) => row.episode === selected);
  const edges = interactions.filter((row) => row.episode === selected);
  const problems: string[] = [];
  const names = new Set<string>();
  for (const node of nodes) {
    if (names.has(node.name)) problems.push('Repeated character ' + node.name);
    names.add(node.name);
  }
  const pairs = new Set<string>();
  for (const edge of edges) {
    const label = edge.source + '–' + edge.target;
    if (!names.has(edge.source) || !names.has(edge.target))
      problems.push('Missing endpoint ' + label);
    if (edge.source === edge.target) problems.push('Self-link ' + edge.source);
    const key = pairKey(edge.source, edge.target);
    if (pairs.has(key)) problems.push('Repeated pair ' + label);
    pairs.add(key);
    if (!Number.isInteger(edge.scenes) || edge.scenes <= 0)
      problems.push('Invalid weight ' + label);
  }
  return { characters: nodes, interactions: edges, problems };
}
