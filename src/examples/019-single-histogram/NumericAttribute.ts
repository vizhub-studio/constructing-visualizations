import type { PenguinRow } from './usePenguinsDataset';

// Each attribute is one quantitative column the histogram can summarize. The
// accessor, label, unit, and number format travel together so the menu, scales,
// axes, and hover readout all derive their text from the selected attribute.
export interface NumericAttribute {
  key: string;
  label: string;
  unit: string;
  accessor: (row: PenguinRow) => number;
  format: (value: number) => string;
}

// The x-axis label names the binned quantity and its unit.
export function attributeLabel(attribute: NumericAttribute): string {
  return `${attribute.label} (${attribute.unit})`;
}
