import type { PenguinRow } from './usePenguinsDataset';

const columns = [
  'species',
  'island',
  'bill_length_mm',
  'bill_depth_mm',
  'flipper_length_mm',
  'body_mass_g',
  'sex',
  'year',
] as const;

export function RecordsTable({
  filteredData,
  rowIds,
}: {
  filteredData: PenguinRow[];
  rowIds: Map<PenguinRow, number>;
}) {
  return (
    <section className="flex-[1_1_0%] min-h-0 overflow-auto">
      <p>
        Showing {Math.min(20, filteredData.length)} of {filteredData.length}{' '}
        matching records
      </p>
      <table className="w-full text-sm">
        <thead>
          <tr>
            {columns.map((key) => (
              <th key={key} className="text-left p-1">
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.slice(0, 20).map((row) => (
            <tr key={rowIds.get(row)} className="border-t">
              {columns.map((column) => (
                <td key={column} className="p-1">
                  {Number.isNaN(row[column]) ? '—' : row[column]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
