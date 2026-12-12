const swatches = (colors: readonly string[]) =>
  colors.map((color, i) => ({
    color,
    label: String(i + 1),
  }));
export const ramp = (color: (t: number) => string) =>
  Array.from({ length: 80 }, (_, i) => color(i / 79));
export const palette = (
  name: string,
  colors: readonly string[],
  label: string,
) => ({
  name,
  colors: swatches(colors),
  labels: [label, ''],
});
