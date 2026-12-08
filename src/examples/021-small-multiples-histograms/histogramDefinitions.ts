import type { PenguinRow } from './usePenguinsDataset';

const bodyMassValue = (penguin: PenguinRow) => penguin.body_mass_g;
const flipperLengthValue = (penguin: PenguinRow) => penguin.flipper_length_mm;
const billLengthValue = (penguin: PenguinRow) => penguin.bill_length_mm;
const billDepthValue = (penguin: PenguinRow) => penguin.bill_depth_mm;

interface HistogramDefinition {
  id: string;
  title: string;
  xAxisLabel: string;
  binValue: (penguin: PenguinRow) => number;
}

export const histogramDefinitions: HistogramDefinition[] = [
  {
    id: 'body-mass',
    title: 'Body Mass',
    xAxisLabel: 'Body Mass (g)',
    binValue: bodyMassValue,
  },
  {
    id: 'flipper-length',
    title: 'Flipper Length',
    xAxisLabel: 'Flipper Length (mm)',
    binValue: flipperLengthValue,
  },
  {
    id: 'bill-length',
    title: 'Bill Length',
    xAxisLabel: 'Bill Length (mm)',
    binValue: billLengthValue,
  },
  {
    id: 'bill-depth',
    title: 'Bill Depth',
    xAxisLabel: 'Bill Depth (mm)',
    binValue: billDepthValue,
  },
];

