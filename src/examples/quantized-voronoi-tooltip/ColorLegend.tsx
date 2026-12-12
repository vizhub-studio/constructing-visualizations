interface Props {
  series: readonly { label: string; color: string }[];
  active: string | null;
  onHover: (label: string | null) => void;
  onFocus: (label: string | null) => void;
}

export function ColorLegend({ series, active, onHover, onFocus }: Props) {
  return (
    <ul
      aria-label="Rate series"
      className="flex flex-wrap justify-center gap-x-4"
    >
      {series.map(({ label, color }) => (
        <li
          key={label}
          tabIndex={0}
          onPointerEnter={() => onHover(label)}
          onPointerLeave={() => onHover(null)}
          onFocus={() => onFocus(label)}
          onBlur={() => onFocus(null)}
          style={{ opacity: active && active !== label ? 0.45 : 1 }}
        >
          <span
            aria-hidden="true"
            className="mr-1 inline-block w-3 h-3 rounded-full"
            style={{ background: color }}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}
