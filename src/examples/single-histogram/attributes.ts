import { integerFormat, oneDecimalFormat } from './numberFormats';
import type { NumericAttribute } from './NumericAttribute';

export const attributes: NumericAttribute[] = [
  {
    key: 'body_mass_g',
    label: 'Body Mass',
    unit: 'g',
    accessor: (row) => row.body_mass_g,
    format: (value) => integerFormat.format(value),
  },
  {
    key: 'flipper_length_mm',
    label: 'Flipper Length',
    unit: 'mm',
    accessor: (row) => row.flipper_length_mm,
    format: (value) => integerFormat.format(value),
  },
  {
    key: 'bill_length_mm',
    label: 'Bill Length',
    unit: 'mm',
    accessor: (row) => row.bill_length_mm,
    format: (value) => oneDecimalFormat.format(value),
  },
  {
    key: 'bill_depth_mm',
    label: 'Bill Depth',
    unit: 'mm',
    accessor: (row) => row.bill_depth_mm,
    format: (value) => oneDecimalFormat.format(value),
  },
];

export const defaultAttributeKey = 'body_mass_g';

export function getAttribute(key: string): NumericAttribute {
  return attributes.find((attribute) => attribute.key === key) ?? attributes[0];
}
