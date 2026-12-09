import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBrushOverlay } from './renderBrushOverlay';
import type { ScatterScales } from './useScatterScales';
import type { DomainRect } from './brushPredicate';

interface Props {
  scales: ScatterScales;
  width: number;
  height: number;
  range: DomainRect | null;
  onBrush: (rect: DomainRect | null) => void;
}

// React owns this container group; D3 attaches the brush behavior that draws
// the draggable selection rectangle inside it. This overlay sits on top of the
// marks and captures the pointer so dragging selects a region.
export function BrushOverlay({ scales, width, height, range, onBrush }: Props) {
  const ref = useRef<SVGGElement>(null);

  // The selection is read through a ref so that changing it does not re-run the
  // effect below. Re-initializing the brush on every selection change would
  // re-project the last committed rectangle in the middle of a drag.
  const rangeRef = useRef(range);
  useEffect(() => {
    rangeRef.current = range;
  }, [range]);

  // Re-runs only when the scales change — a resize or a new encoding — which is
  // exactly when the previous rectangle has to be re-projected.
  useEffect(() => {
    if (!ref.current) return;
    renderBrushOverlay(select(ref.current), {
      ...scales,
      width,
      height,
      range: rangeRef.current,
      onBrush,
    });
  }, [scales, width, height, onBrush]);

  return <g ref={ref} className="brush-overlay" />;
}
