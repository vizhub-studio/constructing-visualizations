import type { Sample } from './grid';

export function Output({ sample }: { sample: Sample | null }) {
  return (
    <output className="text-center min-h-6">
      {sample && `${sample.series} · ${sample.date} · ${sample.value}%`}
    </output>
  );
}
