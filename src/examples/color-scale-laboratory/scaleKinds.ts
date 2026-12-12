export type ScaleKind = 'sequential' | 'quantize' | 'quantile';

export const kindOptions: { value: ScaleKind; label: string }[] = [
  { value: 'sequential', label: 'Sequential (continuous)' },
  { value: 'quantize', label: 'Quantize (equal-width classes)' },
  { value: 'quantile', label: 'Quantile (equal-count classes)' },
];
