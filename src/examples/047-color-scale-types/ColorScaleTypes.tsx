import { ScaleRow } from './ScaleRow';
import { rows, thresholds } from './scales';

export function ColorScaleTypes() {
  return (
    <main className="h-full overflow-auto p-3 space-y-2">
      {rows.map((row) => (
        <ScaleRow key={row.name} {...row} />
      ))}
      <p className="text-xs">
        Quantize uses equal-width intervals. Quantile thresholds:{' '}
        {thresholds.map((n) => n.toFixed(1)).join(', ')}.
      </p>
    </main>
  );
}
