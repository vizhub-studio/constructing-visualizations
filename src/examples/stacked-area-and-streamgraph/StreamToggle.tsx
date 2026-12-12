export function StreamToggle({
  stream,
  onChange,
}: {
  stream: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <header className="p-2 flex flex-wrap gap-3">
      <label>
        <input
          type="checkbox"
          checked={stream}
          onChange={(event) => onChange(event.target.checked)}
        />{' '}
        Streamgraph
      </label>
    </header>
  );
}
