import type { Layout } from './treeLayout';

const layouts: { value: Layout; label: string }[] = [
  { value: 'cartesian', label: 'Cartesian' },
  { value: 'radial', label: 'Radial' },
];

export function LayoutMenu({
  layout,
  onChange,
}: {
  layout: Layout;
  onChange: (layout: Layout) => void;
}) {
  return (
    <fieldset className="flex gap-2">
      <legend className="sr-only">Tree layout</legend>
      {layouts.map(({ value, label }) => (
        <label key={value} className="flex items-center gap-1">
          <input
            type="radio"
            name="tree-layout"
            checked={layout === value}
            onChange={() => onChange(value)}
          />{' '}
          {label}
        </label>
      ))}
    </fieldset>
  );
}
