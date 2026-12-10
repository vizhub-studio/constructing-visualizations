import { AttributeMenu } from './AttributeMenu';
import { BinCountSlider } from './BinCountSlider';
import { attributes } from './attributes';
import type { HistogramBin } from './binAccessors';
import { histogramReadout } from './histogramReadout';
import type { HistogramControls } from './useHistogramControls';
import type { PenguinRow } from './usePenguinsDataset';

interface Props {
  controls: HistogramControls;
  rows: PenguinRow[] | null;
  bins: HistogramBin[] | null;
}

const headerClasses = [
  'flex flex-wrap items-end gap-6',
  'px-4 py-3 border-b border-gray-200',
].join(' ');

export function HistogramHeader({ controls, rows, bins }: Props) {
  return (
    <header className={headerClasses}>
      <AttributeMenu
        value={controls.attributeKey}
        onChange={controls.changeAttribute}
        options={attributes}
      />
      <BinCountSlider
        value={controls.binCount}
        onChange={controls.changeBinCount}
      />
      <p
        className="ml-auto text-sm text-gray-600 tabular-nums"
        aria-live="polite"
      >
        {histogramReadout(controls, rows, bins)}
      </p>
    </header>
  );
}
