import { select } from 'd3-selection';
import { projectTree } from './projectTree.js';
import { drawLinks } from './treeLinks.js';
import { drawNodes } from './treeNodes.js';
import { drawLabels } from './treeLabels.js';
export function renderTree(layer, root, radial, width, height) {
    const { x, y, curve } = projectTree(radial, width, height);
    const group = select(layer);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = !layer.childElementCount || reduced ? 0 : 450;
    drawLinks(group, root, curve, duration);
    drawNodes(group, root, { x, y }, duration);
    drawLabels(group, root, { x, y }, duration);
}
