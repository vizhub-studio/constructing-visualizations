import { MeasureMenu } from './MeasureMenu';
import { measures } from './measures';

interface Props {
  measureKey: string;
  setMeasureKey: (key: string) => void;
}

// The header with the menu that chooses what the bar heights encode.
export function MeasureHeader({ measureKey, setMeasureKey }: Props) {
  return (
    <header
      className="flex flex-wrap items-center gap-6 px-4 py-3 border-b
        border-gray-200"
    >
      <MeasureMenu
        value={measureKey}
        onChange={setMeasureKey}
        options={measures}
      />
    </header>
  );
}
