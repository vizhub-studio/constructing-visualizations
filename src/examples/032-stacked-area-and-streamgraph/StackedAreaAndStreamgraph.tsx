import { useEffect, useMemo, useRef, useState } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { ColorLegend } from './ColorLegend';
import { renderAreas, highlightAreas } from './renderAreas';
import { useActivityDataset } from './useActivityDataset';
import { useDimensions } from './useDimensions';
import { prepareModel, makeLayers } from './model';
import { makeScales, margin } from './scales';
import { Labels } from './Labels';
const { left, bottom } = margin;

export function StackedAreaAndStreamgraph() {
  const { data, error } = useActivityDataset();
  const [stream, setStream] = useState(false);
  const [hoveredActivity, setHoveredActivity] = useState<string | null>(null);
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const marks = useRef<SVGGElement>(null),
    xAxis = useRef<SVGGElement>(null),
    yAxis = useRef<SVGGElement>(null);
  const model = useMemo(() => (data ? prepareModel(data) : null), [data]);
  const layers = useMemo(
    () => model && makeLayers(model, stream),
    [model, stream],
  );
  const scales = useMemo(
    () => makeScales(layers, width, height),
    [layers, width, height],
  );
  useEffect(() => {
    if (
      !model ||
      !layers ||
      !scales ||
      !marks.current ||
      !xAxis.current ||
      !yAxis.current
    )
      return;
    renderAreas(
      marks.current,
      layers,
      scales.x,
      scales.y,
      model.color,
      model.labels,
    );
    select(xAxis.current).call(
      axisBottom(scales.x)
        .tickValues([0, 360, 720, 1080, 1439])
        .tickFormat(
          (n) =>
            Math.floor(Number(n) / 60) +
            ':' +
            String(Number(n) % 60).padStart(2, '0'),
        ),
    );
    if (stream) select(yAxis.current).selectAll('*').remove();
    else select(yAxis.current).call(axisLeft(scales.y).ticks(4, '.0%'));
  }, [model, layers, scales, stream]);
  useEffect(() => {
    if (marks.current) highlightAreas(marks.current, hoveredActivity);
  }, [model, layers, scales, hoveredActivity]);
  return (
    <main className="w-full h-full flex flex-col">
      <header className="p-2 flex flex-wrap gap-3">
        <label>
          <input
            type="checkbox"
            checked={stream}
            onChange={(event) => setStream(event.target.checked)}
          />{' '}
          Streamgraph
        </label>
      </header>
      <div className="flex flex-1 min-h-0 min-w-0 flex-col lg:flex-row">
        <div ref={ref} className="relative flex-1 min-h-0 min-w-0">
          {error ? (
            <p role="alert">{error}</p>
          ) : !model ? (
            <p>Loading activity shares…</p>
          ) : (
            <svg
              className="absolute inset-0 w-full h-full"
              role="img"
              aria-label="Weighted activity shares over a day"
            >
              <g ref={marks} className="marks" />
              <g className="axes">
                <g
                  ref={xAxis}
                  className="x-axis"
                  transform={`translate(0,${height - bottom})`}
                />
                <g
                  ref={yAxis}
                  className="y-axis"
                  transform={`translate(${left},0)`}
                />
              </g>
              <Labels width={width} height={height} stream={stream} />
            </svg>
          )}
        </div>
        {model && (
          <ColorLegend
            colorScale={model.color}
            labels={model.labels}
            hoveredActivity={hoveredActivity}
            setHoveredActivity={setHoveredActivity}
          />
        )}
      </div>
    </main>
  );
}
