import type { PenguinRow } from './PenguinRow';

export interface NumericAttribute {
  key: string;
  label: string;
  unit: string;
  accessor: (row: PenguinRow) => number;
  format: (value: number) => string;
}

export function attributeLabel(attribute: NumericAttribute): string {
  return `${attribute.label} (${attribute.unit})`;
}
