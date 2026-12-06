export interface CharacterRow {
  episode: string;
  name: string;
  scenes: number;
  colour: string;
}

export interface InteractionRow {
  episode: string;
  source: string;
  target: string;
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
