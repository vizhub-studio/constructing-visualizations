import { RateLines } from './RateLines';
import { RateAxes } from './RateAxes';
import { RateLabels } from './RateLabels';
import { LookupLayer } from './LookupLayer';
import type { useGridLookup } from './useGridLookup';
import type { Sample } from './grid';
import { left, right, top, bottom } from './config';
import type { makeScales } from './makeScales';
import type { MacroRow } from './parseMacroRow';

interface PlotProps {
  rows: MacroRow[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
  width: number;
  height: number;
  active: string | null;
  showOverlay: boolean;
  cellSize: number;
  points: Sample[];
  lookup: ReturnType<typeof useGridLookup>;
}

export function QuantizedRatePlot(props: PlotProps) {
  const { rows, scales, width, height, active } = props;
  const { lookup, points, cellSize, showOverlay } = props;
  return (
    <svg
      width={width}
      height={height}
      role="group"
      aria-label="Two monthly US interest rates"
    >
      <RateLabels {...{ width, height }} />
      <RateLines {...{ rows, scales, active }} />
      <RateAxes {...{ scales, height }} />
      <LookupLayer
        {...lookup}
        {...{ points, cellSize, showOverlay }}
        width={width - left - right}
        height={height - top - bottom}
      />
    </svg>
  );
}
