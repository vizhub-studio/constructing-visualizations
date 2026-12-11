export function indexRows(data) {
    return new Map(data?.map((row, index) => [row, index]));
}
