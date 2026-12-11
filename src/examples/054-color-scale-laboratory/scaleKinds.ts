export type ScaleKind = 'sequential' | 'quantize' | 'quantile';

export const scaleKinds: ScaleKind[] = ['sequential', 'quantize', 'quantile'];

export const scaleLabels: Record<ScaleKind, string> = {
  sequential: 'Sequential (continuous)',
  quantize: 'Quantize (equal-width classes)',
  quantile: 'Quantile (equal-count classes)',
};
