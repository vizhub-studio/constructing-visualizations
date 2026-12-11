import { margin } from './treeLayout.js';
export function projectTree(radial, width, height) {
    const x = (node) => radial ? width / 2 + Math.sin(node.x) * node.y : margin + node.x;
    const y = (node) => radial ? height / 2 - Math.cos(node.x) * node.y : margin + node.y;
    const curve = (link) => {
        const a = link.source, b = link.target;
        if (radial) {
            const r = (a.y + b.y) / 2;
            const ax = width / 2 + r * Math.sin(a.x);
            const ay = height / 2 - r * Math.cos(a.x);
            const bx = width / 2 + r * Math.sin(b.x);
            const by = height / 2 - r * Math.cos(b.x);
            return `M${x(a)},${y(a)}C${ax},${ay} ${bx},${by} ${x(b)},${y(b)}`;
        }
        const mid = (y(a) + y(b)) / 2;
        return `M${x(a)},${y(a)}C${x(a)},${mid} ${x(b)},${mid} ${x(b)},${y(b)}`;
    };
    return { x, y, curve };
}
