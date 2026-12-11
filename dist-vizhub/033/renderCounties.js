import { select } from 'd3-selection';
import { countyId } from './geo.js';
export function renderCounties(layer, features, path) {
    const counties = select(layer)
        .selectAll('path')
        .data(features, countyId)
        .join('path')
        .attr('d', path)
        .attr('fill', '#d0d0d0')
        .attr('stroke', 'black')
        .attr('stroke-width', 0.2)
        .on('mouseenter', function () {
        select(this).attr('fill', 'black');
    })
        .on('mouseleave', function () {
        select(this).attr('fill', '#d0d0d0');
    });
    counties
        .selectAll('title')
        .data((feature) => [countyId(feature)])
        .join('title')
        .text((id) => id);
}
