import { bin, extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
export const targetBinCount = 20;
export function histogramBins(data, value) {
    const validData = data.filter((row) => Number.isFinite(value(row)));
    const [min, max] = extent(validData, value);
    if (min === undefined || max === undefined)
        return null;
    const scale = scaleLinear().domain([min, max]).nice();
    const domain = scale.domain();
    const generator = bin()
        .value(value)
        .domain(domain)
        .thresholds(scale.ticks(targetBinCount));
    return {
        domain,
        generator,
        baseline: generator(validData),
    };
}
export function selectedBins(generator, filteredData, value) {
    return generator(filteredData.filter((row) => Number.isFinite(value(row))));
}
