import { columnLabel, cellClass, formatCell } from './formatCell';
import { columns } from './columns';
import type { PenguinRow } from './PenguinRow';

interface Props {
  filteredData: PenguinRow[];
  rowIds: Map<PenguinRow, number>;
}

export function RecordsTable({ filteredData, rowIds }: Props) {
  const shown = filteredData.slice(0, 20);
  return (
    <section className="flex-[1_1_0%] min-h-0 overflow-auto">
      <p>
        Showing {shown.length} of {filteredData.length} matching records
      </p>
      <table className="w-full text-sm">
        <thead>
          <tr>
            {columns.map((key) => (
              <th key={key} className="text-left p-1">
                {columnLabel(key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((row) => (
            <tr key={rowIds.get(row)} className="border-t">
              {columns.map((column) => (
                <td key={column} className={cellClass(row[column])}>
                  {formatCell(column, row[column])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
