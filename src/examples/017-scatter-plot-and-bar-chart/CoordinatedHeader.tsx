import { EncodingMenu } from './EncodingMenu';
import { MeasureMenu } from './MeasureMenu';
import { columns } from './columns';
import { measures } from './measures';

interface Props {
  xKey: string;
  setXKey: (key: string) => void;
  yKey: string;
  setYKey: (key: string) => void;
  measureKey: string;
  setMeasureKey: (key: string) => void;
}

// The menus for both views: the scatter plot's two axes and the bar measure.
export function CoordinatedHeader(props: Props) {
  const { xKey, setXKey, yKey, setYKey, measureKey, setMeasureKey } = props;
  return (
    <header
      className="flex flex-wrap items-end gap-6 px-4 py-3 border-b
        border-gray-200"
    >
      <EncodingMenu
        label="X Axis"
        value={xKey}
        onChange={setXKey}
        options={columns}
      />
      <EncodingMenu
        label="Y Axis"
        value={yKey}
        onChange={setYKey}
        options={columns}
      />
      <MeasureMenu
        value={measureKey}
        onChange={setMeasureKey}
        options={measures}
      />
    </header>
  );
}
