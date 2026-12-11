import { useMemo } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { createColorScale } from './createColorScale';
import { colorValue } from './config';
import type { ScaleKind } from './scaleKinds';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function useColorLab(kind: ScaleKind, classCount: number) {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const filteredData = useMemo(() => {
    if (!data) return null;
    return data
      .filter((row) => Number.isFinite(colorValue(row)))
      .sort((a, b) => colorValue(a) - colorValue(b));
  }, [data]);
  const colorScale = useMemo(() => {
    if (!filteredData?.length) return null;
    const values = filteredData.map(colorValue);
    return createColorScale(kind, values, classCount);
  }, [filteredData, kind, classCount]);

  return { data, error, filteredData, colorScale };
}
