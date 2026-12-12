import { ScaleRow } from './ScaleRow';
import { thresholds } from './scales';
import { rows } from './rows';

export function ColorScaleTypes() {
  return (
    <main className="h-full overflow-auto p-3 space-y-2">
      {rows.map((row) => (
        <ScaleRow key={row.name} {...row} />
      ))}
      <p className="text-xs">
        Quantize uses equal-width intervals. Quantile uses observed ranks.
        Thresholds:{' '}
        {thresholds.map((n) => n.toFixed(1)).join(', ')}.
        Diverging centers on zero; ordinal maps categories, not magnitudes.
      </p>
    </main>
  );
}
