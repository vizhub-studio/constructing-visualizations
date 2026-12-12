import type { Selection } from 'd3-selection';

export interface IndexedCell<T> {
  row: T;
  index: number;
  path: string;
}

export function indexedCells<T>(
  data: T[],
  render: (index: number) => string | null,
): IndexedCell<T>[] {
  return data.flatMap((row, index) => {
    const path = render(index);
    return path ? [{ row, index, path }] : [];
  });
}

export function bindCellPointers<T>(
  paths: Selection<SVGPathElement, IndexedCell<T>, SVGGElement, unknown>,
  group: SVGGElement,
  show: (event: PointerEvent, cell: IndexedCell<T>) => void,
  clear: () => void,
) {
  let tapped: number | null = null;
  const dismiss = () => {
    tapped = null;
    clear();
  };
  const outside = (event: PointerEvent) => {
    if (event.target instanceof Node && !group.contains(event.target)) {
      dismiss();
    }
  };
  paths
    .on('pointerenter.cell', (event: PointerEvent, cell) => {
      if (event.pointerType === 'mouse') show(event, cell);
    })
    .on('pointerleave.cell', (event: PointerEvent) => {
      if (event.pointerType === 'mouse') dismiss();
    })
    .on('pointerup.cell', (event: PointerEvent, cell) => {
      if (event.pointerType === 'mouse') return;
      if (tapped === cell.index) dismiss();
      else {
        tapped = cell.index;
        show(event, cell);
      }
    })
    .on('pointercancel.cell', dismiss);
  window.addEventListener('pointerdown', outside);
  return () => {
    paths.on('.cell', null);
    window.removeEventListener('pointerdown', outside);
    dismiss();
  };
}
