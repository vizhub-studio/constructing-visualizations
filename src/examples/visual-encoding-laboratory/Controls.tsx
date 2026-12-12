import { datasetIds, datasets } from './datasets';
import type { DatasetId } from './datasets';

interface Props {
  datasetId: DatasetId;
  setDatasetId: (id: DatasetId) => void;
  showValues: boolean;
  setShowValues: (show: boolean) => void;
}

export function Controls(props: Props) {
  const { datasetId, setDatasetId, showValues, setShowValues } = props;

  return (
    <div className="absolute top-2 left-2 z-10 flex gap-4 text-sm">
      <label>
        Values{' '}
        <select
          value={datasetId}
          onChange={(event) => setDatasetId(event.target.value as DatasetId)}
        >
          {datasetIds.map((id) => (
            <option key={id} value={id}>
              {datasets[id].label}
            </option>
          ))}
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={showValues}
          onChange={(event) => setShowValues(event.target.checked)}
        />{' '}
        Show values
      </label>
    </div>
  );
}
