import { useEffect, useMemo, useRef, useState } from 'react';
import { csv } from 'd3-fetch';
import {
  stratify,
  tree as layoutTree,
  type HierarchyPointNode,
  type HierarchyPointLink,
} from 'd3-hierarchy';
import { linkRadial, linkVertical } from 'd3-shape';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';

interface Row {
  name: string;
  m49_code: string;
  parent_m49: string;
  level: string;
  iso_alpha3: string;
}

type Layout = 'cartesian' | 'radial';

export function TreeOfWorldCountries() {
  const [data, setData] = useState<Row[] | null>(null);
  const [error, setError] = useState('');
  const [layout, setLayout] = useState<Layout>('cartesian');
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);

  useEffect(() => {
    let active = true;
    csv<Row>(import.meta.env.BASE_URL + 'datasets/un-m49/un_m49_hierarchy.csv',
      row => row as unknown as Row)
      .then(rows => { if (active) setData(rows); })
      .catch(err => { if (active) setError(String(err)); });
    return () => { active = false; };
  }, []);

  const model = useMemo(() => {
    if (!data) return null;
    try {
      return {
        root: stratify<Row>().id(row => row.m49_code)
          .parentId(row => row.parent_m49 || null)(data),
        error: '',
      };
    } catch (err) {
      return { root: null, error: String(err) };
    }
  }, [data]);

  useEffect(() => {
    if (!model?.root || !layer.current || width < 150 || height < 150) return;

    const radial = layout === 'radial';
    const margin = 35;
    // Both representations use the same hierarchy and tidy-tree algorithm.
    // Only the layout extent and coordinate mapping differ.
    const root = layoutTree<Row>().size(radial
      ? [2 * Math.PI, Math.max(1, Math.min(width, height) / 2 - margin)]
      : [width - 2 * margin, height - 2 * margin])(model.root.copy());

    const x = (node: HierarchyPointNode<Row>) =>
      radial ? Math.sin(node.x) * node.y : node.x;
    const y = (node: HierarchyPointNode<Row>) =>
      radial ? -Math.cos(node.x) * node.y : node.y;

    const group = select(layer.current).attr('transform', radial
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
  }, [model, width, height, layout]);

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
