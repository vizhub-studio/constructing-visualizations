export function parseMeasurement(value) {
    return value?.trim() ? Number(value) : NaN;
}
