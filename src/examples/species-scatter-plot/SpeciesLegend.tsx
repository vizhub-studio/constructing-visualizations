import { species, speciesColor, speciesPath } from './speciesEncoding';

export function SpeciesLegend() {
  return (
    <ul
      aria-label="Species legend"
      className="flex flex-wrap justify-center gap-4 p-2 text-sm"
    >
      {species.slice(0, 3).map((name) => (
        <li key={name} className="flex items-center gap-1">
          <svg width={16} height={16} aria-hidden="true">
            <path
              transform="translate(8,8)"
              d={speciesPath(name) ?? ''}
              fill={speciesColor(name)}
            />
          </svg>
          {name}
        </li>
      ))}
    </ul>
  );
}
