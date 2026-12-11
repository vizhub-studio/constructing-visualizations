import { stratify, tree as layoutTree } from 'd3-hierarchy';
const countryId = (row) => row.m49_code;
const parentId = (row) => row.parent_m49 || null;
export const margin = 35;
export function buildHierarchy(data) {
    return stratify().id(countryId).parentId(parentId)(data);
}
export function createTreeLayout(root, layout, width, height) {
    const size = layout === 'radial'
        ? [2 * Math.PI, Math.max(1, Math.min(width, height) / 2 - margin)]
        : [width - 2 * margin, height - 2 * margin];
    return layoutTree().size(size)(root.copy());
}
