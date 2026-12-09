import type { PenguinRow } from './usePenguinsDataset';

function parseMeasurement(value: string | undefined) {
  if (!value?.trim()) return NaN;
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
}

export function parsePenguinRow(
  rawRow: Record<string, string | undefined>,
): PenguinRow {
  return {
    species: rawRow.species ?? '',
    island: rawRow.island ?? '',
    bill_length_mm: parseMeasurement(rawRow.bill_length_mm),
    bill_depth_mm: parseMeasurement(rawRow.bill_depth_mm),
    flipper_length_mm: parseMeasurement(rawRow.flipper_length_mm),
    body_mass_g: parseMeasurement(rawRow.body_mass_g),
    sex: rawRow.sex ?? '',
    year: rawRow.year ?? '',
  };
}

