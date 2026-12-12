import type { PenguinRow } from './PenguinRow';

export function indexRows(data: PenguinRow[] | null) {
  return new Map(data?.map((row, index) => [row, index]));
}
