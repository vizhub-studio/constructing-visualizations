import { classCounts } from './config';
import { scaleKinds, scaleLabels } from './scaleKinds';
import type { ScaleKind } from './scaleKinds';

interface Props {
  kind: ScaleKind;
  setKind: (kind: ScaleKind) => void;
  classCount: number;
  setClassCount: (classCount: number) => void;
}

export function ScaleMenu(props: Props) {
  const { kind, setKind, classCount, setClassCount } = props;

  return (
    <div className="absolute top-2 left-2 z-10 flex gap-4 text-sm">
      <label>
        Scale{' '}
        <select
          value={kind}
          onChange={(event) => setKind(event.target.value as ScaleKind)}
        >
          {scaleKinds.map((option) => (
            <option key={option} value={option}>
              {scaleLabels[option]}
            </option>
          ))}
        </select>
      </label>
      <label>
        Classes{' '}
        <select
          value={classCount}
          disabled={kind === 'sequential'}
          onChange={(event) => setClassCount(Number(event.target.value))}
        >
          {classCounts.map((count) => (
            <option key={count} value={count}>
              {count}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
