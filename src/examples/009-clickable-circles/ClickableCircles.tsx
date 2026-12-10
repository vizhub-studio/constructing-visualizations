import { useEffect, useMemo, useRef, useState } from 'react';
import { select } from 'd3-selection';
import { scalesForSize } from './scales';
import { data } from './config';
import { useDimensions } from './useDimensions';
import { renderCircles } from './renderCircles';
export function ClickableCircles() {
  const marksRef = useRef<SVGGElement>(null);
  const { ref: divRef, dimensions } = useDimensions();
  const [selectedCircleId, setSelectedCircleId] = useState<number | null>(null);

  // The scales only depend on the measured size, so memoize them to avoid
  // rebuilding them on every render (e.g. each selection change).
  const scales = useMemo(
    () => dimensions && scalesForSize(dimensions.width, dimensions.height),
    [dimensions],
  );

  useEffect(() => {
    const marks = marksRef.current;
    if (!marks || !scales) return;

    renderCircles(select(marks), {
      data,
      xScale: scales.xScale,
      yScale: scales.yScale,
      selectedCircleId,
      setSelectedCircleId,
    });
  }, [scales, selectedCircleId]);

  return (
    <div ref={divRef} className="relative w-full h-full">
      <svg
        className="absolute inset-0 w-full h-full"
        role="group"
        aria-label="Responsive scatter plot showing 6 clickable data points"
      >
        {scales ? (
          <g ref={marksRef} className="marks" />
        ) : null}
      </svg>
    </div>
  );
}
