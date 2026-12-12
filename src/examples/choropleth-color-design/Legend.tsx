import { missingColor } from './config';
import type { Swatch } from './Scheme';

export function Legend({ swatches }: { swatches: Swatch[] }) {
  const all = [...swatches, { color: missingColor, label: 'No income data' }];

  return (
    <ul
      aria-label="Median household income legend"
      className="flex flex-wrap justify-center gap-x-4 gap-y-1 px-2 text-sm"
    >
      {all.map(({ color, label }) => (
        <li key={color + label} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-3 h-3 rounded-full"
            style={{ background: color }}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}
