import { useEffect, useMemo, useRef } from 'react';
import { useDimensions } from './useDimensions';
import { projectMap, renderPoints } from './renderMap';
import { IncidentMapSvg } from './IncidentMapSvg';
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
        <IncidentMapSvg model={model} dimensions={dimensions}
          marks={marks} unlocated={unlocated} />
      )}
    </div>
  );
}
