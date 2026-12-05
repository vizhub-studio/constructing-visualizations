import type { PenguinRow } from './usePenguinsDataset';

export const xValue = (row: PenguinRow) => row.bill_length_mm;
export const yValue = (row: PenguinRow) => row.bill_depth_mm;
