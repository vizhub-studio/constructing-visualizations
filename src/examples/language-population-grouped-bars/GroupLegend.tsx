export function GroupLegend({
  groups,
  color,
}: {
  groups: string[];
  color: (group: string) => string;
}) {
  return (
    <ul className="legend flex gap-3 ml-auto">
      {groups.map((group) => (
        <li key={group} className="flex items-center gap-1">
          <span
            className="inline-block w-3 h-3"
            style={{ background: color(group) }}
          />
          {group}
        </li>
      ))}
    </ul>
  );
}
