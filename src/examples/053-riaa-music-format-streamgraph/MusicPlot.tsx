import { useEffect, useRef } from 'react';
import { renderMusic } from './renderMusic';
import type { MusicModel } from './musicModel';
import type { Dimensions } from './useDimensions';

export function MusicPlot({
  model,
  dimensions,
}: {
  model: MusicModel;
  dimensions: Dimensions;
}) {
  const marks = useRef<SVGGElement>(null);
  const labels = useRef<SVGGElement>(null);
  const axis = useRef<SVGGElement>(null);
  const { width, height } = dimensions;
  useEffect(() => {
    if (marks.current && labels.current && axis.current) {
      renderMusic(
        marks.current,
        labels.current,
        axis.current,
        model,
        width,
        height,
      );
    }
  }, [model, width, height]);

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="U.S. recorded music revenue by format, 1973 through 2019"
    >
      <g ref={marks} />
      <g ref={labels} aria-hidden="true" />
      <g ref={axis} />
    </svg>
  );
}
