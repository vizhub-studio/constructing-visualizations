import { memo } from 'react';
import { maskId, labelFontSize, xLabel, xLabelOffset } from './config';
import { margin } from './histogramScales';
import type { HistogramLayers } from './useHistogramLayers';

interface Props {
  width: number;
  height: number;
  layers: HistogramLayers;
}

const ariaLabel =
  'Histogram of county unemployment rates, colored like the map, ' +
  'with a brush that selects a range of rates';

// Static SVG structure: brushing only updates path fills, so skip its render.
export const HistogramSvg = memo(function HistogramSvg({
  width,
  height,
  layers,
}: Props) {
  const { bars, bands, xAxis, yAxis, brush } = layers;

  return (
    <svg width={width} height={height} role="img" aria-label={ariaLabel}>
      <defs>
        <mask id={maskId}>
          <g ref={bars} />
        </mask>
      </defs>
      <g ref={bands} mask={`url(#${maskId})`} />
      <g ref={xAxis} />
      <g ref={yAxis} />
      <text
        x={(margin.left + width - margin.right) / 2}
        y={height - xLabelOffset}
        textAnchor="middle"
        fontSize={labelFontSize}
        fontFamily="sans-serif"
      >
        {xLabel}
      </text>
      <g ref={brush} />
    </svg>
  );
});
