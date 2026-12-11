import { useEffect, useRef } from 'react';
import { highlightMusic, renderMusic } from './renderMusic';
import { highlightLabels } from './renderLabels';
import type { MusicModel } from './musicModel';
import type { Dimensions } from './useDimensions';

export function MusicPlot({ model, dimensions, active }: {
  model: MusicModel;
  dimensions: Dimensions;
  active: string | null;
}) {
  const marks = useRef<SVGGElement>(null);
  const labels = useRef<SVGGElement>(null);
  const axis = useRef<SVGGElement>(null);
  const { width, height } = dimensions;
  useEffect(() => {
    if (marks.current && labels.current && axis.current) {
      renderMusic(marks.current, labels.current, axis.current, model, width, height);
    }
  }, [model, width, height]);
  useEffect(() => {
    if (marks.current) highlightMusic(marks.current, active);
    if (labels.current) highlightLabels(labels.current, active);
  }, [active, model, width, height]);

  return (
    <svg width={width} height={height} role="img"
      aria-label="U.S. recorded music revenue by format, 1973 through 2019">
      <g ref={marks} />
      <g ref={labels} aria-hidden="true" />
      <g ref={axis} />
    </svg>
  );
}
