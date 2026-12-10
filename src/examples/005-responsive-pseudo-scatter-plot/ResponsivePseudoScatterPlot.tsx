import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks } from './renderMarks';
import { useDimensions } from './useDimensions';

export function ResponsivePseudoScatterPlot() {
  const marksRef = useRef<SVGGElement>(null);
  const { ref: divRef, dimensions } = useDimensions();

  useEffect(() => {
    const marks = marksRef.current;
    if (!marks || dimensions.width === 0 || dimensions.height === 0) return;

    renderMarks(select(marks), dimensions);
  }, [dimensions]);

  return (
    <div ref={divRef} className="relative w-full h-full">
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Responsive scatter plot showing 6 data points"
      >
        {dimensions.width > 0 && dimensions.height > 0 ? (
          <g ref={marksRef} className="marks" />
        ) : null}
      </svg>
    </div>
  );
}
