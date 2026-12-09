import { EncodingMenu } from './EncodingMenu';
import { columns } from './columns';

interface Props {
  xKey: string;
  yKey: string;
  setXKey: (key: string) => void;
  setYKey: (key: string) => void;
}

// The header of menus that choose the columns on the x and y axes.
export function EncodingMenus({ xKey, yKey, setXKey, setYKey }: Props) {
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
    </header>
  );
}
