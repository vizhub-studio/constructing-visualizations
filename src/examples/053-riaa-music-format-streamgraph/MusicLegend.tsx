import type { MusicModel } from './musicModel';

export function MusicLegend({ model, active, onChange }: {
  model: MusicModel;
  active: string | null;
  onChange: (format: string | null) => void;
}) {
  return (
    <ul aria-label="Music formats" className="flex flex-wrap gap-2">
      {model.formats.map((format) => (
        <li key={format}>
          <button type="button" aria-pressed={active === format}
            onClick={() => onChange(active === format ? null : format)}
            className="rounded border px-2 py-1 text-sm">
            <span aria-hidden="true" className="mr-2 inline-block size-2"
              style={{ backgroundColor: model.color(format) }} />
            {format}
          </button>
        </li>
      ))}
    </ul>
  );
}
