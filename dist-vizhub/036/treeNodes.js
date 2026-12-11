import 'd3-transition';
export function drawNodes(group, root, { x, y }, duration) {
    const nodes = group
        .selectAll('circle')
        .data(root.descendants(), (node) => node.data.m49_code)
        .join('circle')
        .attr('r', (node) => (node.children ? 3.5 : 1.7))
        .attr('fill', '#000');
    nodes.interrupt().transition().duration(duration).attr('cx', x).attr('cy', y);
    nodes
        .selectAll('title')
        .data((node) => [
        node
            .ancestors()
            .reverse()
            .map((ancestor) => ancestor.data.name)
            .join(' / '),
    ])
        .join('title')
        .text((name) => name);
}
