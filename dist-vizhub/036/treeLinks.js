import 'd3-transition';
export function drawLinks(group, root, curve, duration) {
    group
        .selectAll('path')
        .data(root.links(), (link) => link.target.data.m49_code)
        .join('path')
        .interrupt()
        .transition()
        .duration(duration)
        .attr('d', curve)
        .attr('fill', 'none')
        .attr('stroke', '#aab4bd');
}
