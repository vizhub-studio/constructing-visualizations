interface LegendProps {
  ticks: number[];
  color: (value: number) => string;
  missing: string;
}

// Ordered income swatches use the scatterplot legend's circular marks.
export function ColorLegend({ ticks, color, missing }: LegendProps) {
  return (
    <ul
      aria-label="Median household income legend"
      className="flex flex-wrap justify-center gap-x-4 gap-y-1 px-2 text-sm"
    >
      {ticks.map((value, i) => (
        <li key={value} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-3 h-3 rounded-full"
            style={{ background: color(value) }}
          />
          {i === 0 ? '≤' : i === ticks.length - 1 ? '≥' : ''}${value / 1000}k
        </li>
      ))}
      <li className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="w-3 h-3 rounded-full"
          style={{ background: missing }}
        />
        No income data
      </li>
    </ul>
  );
}
