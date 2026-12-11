import { schemeIds, schemeLabels } from './schemes';
import type { SchemeId } from './schemes';

interface Props {
  schemeId: SchemeId;
  setSchemeId: (id: SchemeId) => void;
}

export function SchemeMenu({ schemeId, setSchemeId }: Props) {
  return (
    <label className="text-center text-sm">
      Color scheme{' '}
      <select
        value={schemeId}
        onChange={(event) => setSchemeId(event.target.value as SchemeId)}
      >
        {schemeIds.map((id) => (
          <option key={id} value={id}>
            {schemeLabels[id]}
          </option>
        ))}
      </select>
    </label>
  );
}
