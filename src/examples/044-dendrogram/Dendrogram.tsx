import { useEffect, useMemo, useRef } from 'react';
import type { HierarchyPointLink, HierarchyPointNode } from 'd3-hierarchy';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { useHierarchyDataset } from './useHierarchyDataset';
import {
  ancestry, buildHierarchy, contentHeight, labelWidth, layoutDendrogram, minLabelSpacing, type Row,
} from './dendrogram';

const margin = { top: 16, right: labelWidth, bottom: 16, left: 16 };
const linkColor = '#aab4bd';
const nodeColor = '#355d7a';
const leafColor = '#789eb4';

// Horizontal layout: the cluster's depth coordinate (node.y) maps to screen x.
const elbow = (link: HierarchyPointLink<Row>) =>
  `M${link.source.y},${link.source.x}V${link.target.x}H${link.target.y}`;

function renderDendrogram(layer: SVGGElement, root: HierarchyPointNode<Row>, leafSpacing: number) {
  const group = select(layer).attr('transform', `translate(${margin.left},${margin.top})`);
  group.selectAll<SVGPathElement, HierarchyPointLink<Row>>('path')
    .data(root.links(), link => link.target.data.m49_code).join('path')
    .attr('d', elbow).attr('fill', 'none').attr('stroke', linkColor);
  const nodes = group.selectAll<SVGCircleElement, HierarchyPointNode<Row>>('circle')
    .data(root.descendants(), node => node.data.m49_code).join('circle')
    .attr('cx', node => node.y).attr('cy', node => node.x)
    .attr('r', node => node.children ? 3 : 2).attr('fill', node => node.children ? nodeColor : leafColor);
  nodes.selectAll('title').data(node => [ancestry(node)]).join('title').text(text => text);
  group.selectAll<SVGTextElement, HierarchyPointNode<Row>>('text.group')
    .data(root.descendants().filter(node => node.children && node.depth > 0), node => node.data.m49_code)
    .join('text').attr('class', 'group').attr('x', node => node.y - 5).attr('y', node => node.x - 5)
    .attr('text-anchor', 'end').attr('font-size', 11).attr('fill', '#333').text(node => node.data.name);
  const leafLabels = leafSpacing >= minLabelSpacing ? root.leaves() : [];
  group.selectAll<SVGTextElement, HierarchyPointNode<Row>>('text.leaf')
    .data(leafLabels, node => node.data.m49_code)
    .join('text').attr('class', 'leaf').attr('x', node => node.y + 6).attr('y', node => node.x)
    .attr('dy', '0.32em').attr('font-size', Math.min(11, leafSpacing - 1)).text(node => node.data.name);
}

export function Dendrogram() {
  const { data, error } = useHierarchyDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const model = useMemo(() => {
    if (!data) return null;
    try {
      return { root: buildHierarchy(data), error: '' };
    } catch (err) {
      return { root: null, error: String(err) };
    }
  }, [data]);
  const leafCount = model?.root?.leaves().length ?? 0;
  const svgHeight = contentHeight(leafCount, height);
  const layout = useMemo(() => {
    if (!model?.root || width <= margin.left + margin.right + 100 || svgHeight <= margin.top + margin.bottom) return null;
    const breadth = svgHeight - margin.top - margin.bottom;
    return { root: layoutDendrogram(model.root, width - margin.left - margin.right, breadth), leafSpacing: breadth / leafCount };
  }, [model, width, svgHeight, leafCount]);
  useEffect(() => {
    if (layout && layer.current) renderDendrogram(layer.current, layout.root, layout.leafSpacing);
  }, [layout]);
  return <main className="flex flex-col w-full h-full">
    <header className="p-2 text-sm">
      {model?.root
        ? `UN M49 geographic hierarchy as a dendrogram: ${leafCount} countries and areas aligned at the right; hover a node for its ancestry.`
        : 'Loading hierarchy…'}
    </header>
    {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
    <div ref={ref} className="relative flex-1 min-h-0 overflow-y-auto">
      <svg width={width} height={svgHeight} role="img" aria-label="Dendrogram of the UN M49 hierarchy of world regions and countries">
        <g ref={layer} />
      </svg>
    </div>
  </main>;
}
