export const binGeometry = (y) => ({
    top: (bin) => y(bin.length),
    height: (bin) => y(0) - y(bin.length),
    baseline: y(0),
});
