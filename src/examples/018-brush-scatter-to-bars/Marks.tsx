import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks, type RenderMarksOptions } from './renderMarks';

// React owns this container group; D3 fills it with the circles. The component
// re-runs the render whenever the rows, scales, hover state, or brush selection
// change.
export function Marks(props: RenderMarksOptions) {
  const { data, xScale, yScale, colorScale, xValue, yValue } = props;
  const { hoveredSpecies, isSelected } = props;
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderMarks(select(ref.current), {
      data,
      xScale,
      yScale,
      colorScale,
      xValue,
      yValue,
      hoveredSpecies,
      isSelected,
    });
  }, [
    data,
    xScale,
    yScale,
    colorScale,
    xValue,
    yValue,
    hoveredSpecies,
    isSelected,
  ]);

  return <g ref={ref} className="marks" />;
}
