interface Props {
  data: unknown[] | null;
  error: string | null;
}

// Says why there is no chart yet: the request failed, is still loading, or
// returned no records. It renders inside the chart's container, so the
// container stays mounted and useDimensions can measure it from the start.
export function DataStatus({ data, error }: Props) {
  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p role="status">Loading penguins…</p>;
  if (!data.length) return <p role="status">No penguin records.</p>;
  return null;
}
