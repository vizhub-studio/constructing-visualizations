import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';

export interface PenguinRow {
  species: string;
  island: string;
  bill_length_mm: number;
  bill_depth_mm: number;
  flipper_length_mm: number;
  body_mass_g: number;
  sex: string;
  year: string;
}

function parseMeasurement(value: string | undefined) {
  if (!value?.trim()) return NaN;
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
}

export function parsePenguinRow(rawRow: Record<string, string | undefined>): PenguinRow {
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

const DATA_URL = `${import.meta.env.BASE_URL}datasets/palmer-penguins/penguins.csv`;

export function usePenguinsDataset() {
  const [data, setData] = useState<PenguinRow[] | null>(null);

  useEffect(() => {
    let cancelled = false;

    csv<PenguinRow>(DATA_URL, parsePenguinRow)
      .then((rows) => {
        if (cancelled) return;
        setData(rows);
      })
      .catch((error) => {
        console.error('Failed to load data', error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
