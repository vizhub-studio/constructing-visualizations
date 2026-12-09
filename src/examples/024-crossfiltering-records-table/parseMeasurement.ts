// A blank measurement is missing, not a measured zero.
export function parseMeasurement(value: string | undefined): number {
  return value?.trim() ? Number(value) : NaN;
}
