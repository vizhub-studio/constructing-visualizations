import { formatBinRange, type HistogramBin } from './binAccessors';
import type { HistogramControls } from './useHistogramControls';
import type { PenguinRow } from './PenguinRow';

export function histogramReadout(
  { hoveredBin, attribute }: HistogramControls,
  rows: PenguinRow[] | null,
  bins: HistogramBin[] | null,
) {
  if (hoveredBin) {
    const range = formatBinRange(hoveredBin, attribute);
    return `${range}: ${hoveredBin.length} penguins`;
  }
  return rows && bins ? `${rows.length} penguins · ${bins.length} bins` : null;
}
