import { useEffect, useMemo, useRef } from 'react';
import { useDimensions } from './useDimensions';
import { histogramScales } from './histogramScales';
import { renderHistogram } from './renderHistogram';
import { useTimeBrush } from './useTimeBrush';
import type { DateRange, MonthBin } from './types';

export function TimeHistogram({
  bins,
  selected,
  onChange,
}: {
  bins: MonthBin[];
  selected: DateRange | null;
  onChange: (range: DateRange | null) => void;
}) {
  const { ref, dimensions } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const time = useRef<SVGGElement>(null);
  const count = useRef<SVGGElement>(null);
  const brush = useRef<SVGGElement>(null);
  const scales = useMemo(
    () =>
      dimensions && histogramScales(bins, dimensions.width, dimensions.height),
    [bins, dimensions],
  );
  useTimeBrush(brush, scales, selected, onChange);
  useEffect(() => {
    if (scales && marks.current && time.current && count.current) {
      renderHistogram(marks.current, time.current, count.current, bins, scales);
    }
  }, [bins, scales]);

  return (
    <div ref={ref} className="min-h-[160px] flex-1 w-full">
      {dimensions && scales && (
        <svg
          width={dimensions.width}
          height={dimensions.height}
          role="img"
          aria-label="Monthly total reported dead and missing"
        >
          <g ref={marks} />
          <g ref={time} />
          <g ref={count} />
          <g ref={brush} />
        </svg>
      )}
    </div>
  );
}
