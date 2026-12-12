import { DataProvider } from './DataProvider';
import { InteractionProvider } from './InteractionProvider';
import { Explorer } from './Explorer';

export function ScatterPlotExplorer() {
  return (
    <DataProvider>
      <InteractionProvider>
        <Explorer />
      </InteractionProvider>
    </DataProvider>
  );
}
