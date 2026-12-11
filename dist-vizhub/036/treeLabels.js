import 'd3-transition';
export function drawLabels(group, root, { x, y }, duration) {
    group
        .selectAll('text')
        .data(root.descendants().filter((node) => node.depth <= 1), (node) => node.data.m49_code)
        .join('text')
        .interrupt()
        .transition()
        .duration(duration)
        .attr('x', x)
        .attr('y', (node) => y(node) - 6)
        .attr('font-size', 10)
        .attr('text-anchor', 'middle')
        .text((node) => node.data.name);
}
