import { classCounts } from './config';
import { MenuSelect } from './MenuSelect';
import { paletteOptions } from './palettes';
import { kindOptions } from './scaleKinds';
import type { ScaleChoice } from './types';

const countOptions = classCounts.map((count) => ({
  value: String(count),
  label: String(count),
}));

interface Props {
  choice: ScaleChoice;
  onChange: (choice: ScaleChoice) => void;
}

export function ScaleMenu({ choice, onChange }: Props) {
  const update = (change: Partial<ScaleChoice>) =>
    onChange({ ...choice, ...change });

  return (
    <div className="flex flex-wrap justify-center gap-4 py-1 text-sm">
      <MenuSelect
        label="Scale"
        value={choice.kind}
        options={kindOptions}
        onChange={(kind) => update({ kind })}
      />
      <MenuSelect
        label="Classes"
        value={String(choice.classCount)}
        options={countOptions}
        onChange={(count) => update({ classCount: Number(count) })}
        disabled={choice.kind === 'sequential'}
      />
      <MenuSelect
        label="Palette"
        value={choice.palette}
        options={paletteOptions}
        onChange={(palette) => update({ palette })}
      />
    </div>
  );
}
