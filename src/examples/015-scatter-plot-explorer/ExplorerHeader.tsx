import { EncodingMenu } from './EncodingMenu';
import { ColorLegend } from './ColorLegend';
import { columns } from './columns';
import { useInteraction } from './InteractionContext';

// The encoding menus and the color legend, above the scatter plot.
export function ExplorerHeader() {
  const { xKey, setXKey, yKey, setYKey } = useInteraction();
  return (
    <header
      className="flex flex-wrap items-center gap-6 px-4 py-3 border-b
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
      <div className="ml-auto">
        <ColorLegend />
      </div>
    </header>
  );
}
