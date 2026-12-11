import { useEffect, useMemo, useRef } from 'react';
import { useDimensions } from './useDimensions';
import { projectMap, renderPoints } from './renderMap';
import { matchesDate } from './dates';
import type { Countries } from './mapGeometry';
import type { DateRange, Incident } from './types';

export function IncidentMap({
  countries,
  incidents,
  selected,
  unlocated,
}: {
  countries: Countries;
  incidents: Incident[];
  selected: DateRange | null;
  unlocated: number;
}) {
  const { ref, dimensions } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const model = useMemo(() => {
    if (!dimensions || dimensions.width < 80 || dimensions.height < 80) {
      return null;
    }
    const { width, height } = dimensions;
    return projectMap(countries, incidents, width, height);
  }, [countries, incidents, dimensions]);
  useEffect(() => {
    if (marks.current && model) {
      renderPoints(
        marks.current,
        model.points.filter((d) => matchesDate(d.date, selected)),
      );
    }
  }, [model, selected]);

  return (
    <div ref={ref} className="min-h-[220px] flex-[2_1_0%] w-full">
      {model && dimensions && (
        <svg
          width={dimensions.width}
          height={dimensions.height}
          role="img"
          aria-label="Map of reported migrant incidents"
        >
          <desc>
            IOM Missing Migrants Project, archived October 2019 subset. Recorded
            incidents are not a complete count. {unlocated} records lack usable
            coordinates and are not mapped.
          </desc>
          <path d={model.sphere} fill="#f5f5f5" />
          <g fill="#d4d4d4" stroke="white" strokeWidth={0.5}>
            {model.land.map((path, i) => (
              <path key={i} d={path} />
            ))}
          </g>
          <g ref={marks} />
        </svg>
      )}
    </div>
  );
}
