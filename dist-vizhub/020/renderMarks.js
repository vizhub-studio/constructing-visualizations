export function renderMarks(selection, { bins, xScale, yScale, binGap }) {
    selection
        .selectAll('rect')
        .data(bins)
        .join('rect')
        .attr('x', (bin) => xScale(bin.x0) + binGap / 2)
        .attr('y', (bin) => yScale(bin.length))
        .attr('width', (bin) => Math.max(0, xScale(bin.x1) - xScale(bin.x0) - binGap))
        .attr('height', (bin) => yScale(0) - yScale(bin.length))
        .attr('fill', 'black');
}
