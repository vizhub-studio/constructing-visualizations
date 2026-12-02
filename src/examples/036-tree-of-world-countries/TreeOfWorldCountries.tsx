import { useEffect, useMemo, useRef, useState } from 'react';
import { useHierarchyDataset, type Row } from './useHierarchyDataset';
import {
  stratify,
  tree as layoutTree,
  type HierarchyPointNode,
  type HierarchyPointLink,
} from 'd3-hierarchy';
import { linkRadial, linkVertical } from 'd3-shape';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';

const countryId = (row: Row) => row.m49_code;
const parentId = (row: Row) => row.parent_m49 || null;
const margin = 35;

type Layout = 'cartesian' | 'radial';

function renderTree(layer: SVGGElement, root: HierarchyPointNode<Row>, radial: boolean, width: number, height: number) {
    const x = (node: HierarchyPointNode<Row>) =>
      radial ? Math.sin(node.x) * node.y : node.x;
    const y = (node: HierarchyPointNode<Row>) =>
      radial ? -Math.cos(node.x) * node.y : node.y;

    const group = select(layer).attr('transform', radial
      ? 'translate(' + width / 2 + ',' + height / 2 + ')'
      : 'translate(' + margin + ',' + margin + ')');

    const links = radial
      ? linkRadial<HierarchyPointLink<Row>, HierarchyPointNode<Row>>()
          .angle(node => node.x).radius(node => node.y)
      : linkVertical<HierarchyPointLink<Row>, HierarchyPointNode<Row>>()
          .x(node => node.x).y(node => node.y);

    group.selectAll<SVGPathElement, HierarchyPointLink<Row>>('path')
      .data(root.links(), link => link.target.data.m49_code).join('path')
      .attr('d', link => links(link))
      .attr('fill', 'none').attr('stroke', '#aab4bd');

    const nodes = group.selectAll<SVGCircleElement, HierarchyPointNode<Row>>('circle')
      .data(root.descendants(), node => node.data.m49_code).join('circle')
      .attr('cx', x).attr('cy', y)
      .attr('r', node => node.children ? 3.5 : 1.7)
      .attr('fill', node => node.children ? '#355d7a' : '#789eb4');

    nodes.selectAll('title')
      .data(node => [node.ancestors().reverse().map(ancestor => ancestor.data.name).join(' / ')])
      .join('title').text(name => name);

    group.selectAll<SVGTextElement, HierarchyPointNode<Row>>('text')
      .data(root.descendants().filter(node => node.depth <= 1), node => node.data.m49_code)
      .join('text').attr('x', x).attr('y', node => y(node) - 6)
      .attr('font-size', 10).attr('text-anchor', 'middle').text(node => node.data.name);
}

export function TreeOfWorldCountries() {
  const { data, error } = useHierarchyDataset();
  const [layout, setLayout] = useState<Layout>('cartesian');
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);


  const model = useMemo(() => {
    if (!data) return null;
    try {
      return {
        root: stratify<Row>().id(countryId)
          .parentId(parentId)(data),
        error: '',
      };
    } catch (err) {
      return { root: null, error: String(err) };
    }
  }, [data]);

  const root = useMemo(() => {
    if (!model?.root || width < 150 || height < 150) return null;

    const radial = layout === 'radial';
    // Both representations use the same hierarchy and tidy-tree algorithm.
    // Only the layout extent and coordinate mapping differ.
    const root = layoutTree<Row>().size(radial
      ? [2 * Math.PI, Math.max(1, Math.min(width, height) / 2 - margin)]
      : [width - 2 * margin, height - 2 * margin])(model.root.copy());

    return root;
  }, [model, layout, width, height]);

  useEffect(() => {
    if (root && layer.current) renderTree(layer.current, root, layout === 'radial', width, height);
  }, [root, layout, width, height]);

  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 flex flex-wrap items-center gap-3">
        <span>World geographic hierarchy (M49); hover a node for its ancestry</span>
        <fieldset className="flex gap-2">
          <legend className="sr-only">Tree layout</legend>
          <label className="flex items-center gap-1">
            <input type="radio" name="tree-layout" checked={layout === 'cartesian'}
              onChange={() => setLayout('cartesian')} /> Cartesian
          </label>
          <label className="flex items-center gap-1">
            <input type="radio" name="tree-layout" checked={layout === 'radial'}
              onChange={() => setLayout('radial')} /> Radial
          </label>
        </fieldset>
      </header>
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg className="absolute inset-0 w-full h-full" role="img"
          aria-label={layout + ' tidy tree of world countries'}>
          <g ref={layer} />
        </svg>
        {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
      </div>
    </main>
  );
}
