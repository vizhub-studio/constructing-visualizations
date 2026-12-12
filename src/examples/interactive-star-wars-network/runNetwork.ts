import { constrainPosition, createNetwork } from './network';
import { renderNetwork } from './renderNetwork';
import { installHighlight } from './installHighlight';
import { installNavigation } from './installNavigation';
import type { EpisodeGraph } from './starWarsNetwork';

export function runNetwork(
  viewport: SVGGElement,
  graph: EpisodeGraph,
  width: number,
  height: number,
) {
  const network = createNetwork(
    graph.characters,
    graph.interactions,
    width,
    height,
  );
  const draw = renderNetwork(viewport, network);
  const navigation = installNavigation(viewport, network);
  const clearHighlight = installHighlight(viewport, network);
  const tick = () => {
    for (const node of network.nodes) {
      node.x = constrainPosition(node.x, width);
      node.y = constrainPosition(node.y, height);
    }
    draw();
  };
  tick();
  network.simulation.on('tick.render', tick);
  const dispose = () => {
    clearHighlight();
    navigation.dispose();
    network.simulation.on('tick.render', null).stop();
  };
  return { reset: navigation.reset, dispose };
}
