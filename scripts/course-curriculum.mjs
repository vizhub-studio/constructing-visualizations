// Shared curriculum/registry invariants. This module is intentionally pure for tests.
export function validateCurriculum(curriculum) {
  if (curriculum.schemaVersion !== 1 || !Array.isArray(curriculum.chapters) || !Array.isArray(curriculum.nodes)) {
    throw new Error('Unsupported curriculum schema');
  }
  const chapters = new Set();
  for (const chapter of curriculum.chapters) {
    if (!Number.isInteger(chapter.id) || chapter.id < 1 || typeof chapter.title !== 'string' || !chapter.title.trim() || chapters.has(chapter.id)) {
      throw new Error('Invalid or duplicate chapter');
    }
    chapters.add(chapter.id);
  }
  const nodes = new Map();
  const orders = new Set();
  const exampleIds = new Set();
  for (const node of curriculum.nodes) {
    const order = node.chapter + ':' + node.teachingOrder;
    if (typeof node.id !== 'string' || !/^[AV]\d+$/.test(node.id) || nodes.has(node.id) ||
        typeof node.title !== 'string' || !node.title.trim() || !chapters.has(node.chapter) ||
        !Number.isInteger(node.teachingOrder) || node.teachingOrder < 1 || orders.has(order) ||
        !Array.isArray(node.prerequisites) || new Set(node.prerequisites).size !== node.prerequisites.length) {
      throw new Error('Invalid or duplicate curriculum node: ' + node.id);
    }
    if (node.exampleId !== undefined) {
      if (typeof node.exampleId !== 'string' || !/^\d{3}$/.test(node.exampleId) || exampleIds.has(node.exampleId)) {
        throw new Error('Invalid or duplicate example mapping: ' + node.id);
      }
      exampleIds.add(node.exampleId);
    }
    nodes.set(node.id, node);
    orders.add(order);
  }
  const ordered = [...nodes.values()].sort((a, b) => a.chapter - b.chapter || a.teachingOrder - b.teachingOrder);
  const seen = new Set();
  for (const node of ordered) {
    for (const prerequisite of node.prerequisites) {
      if (!nodes.has(prerequisite)) throw new Error('Unknown prerequisite: ' + prerequisite);
      if (!seen.has(prerequisite)) throw new Error('Non-topological teaching order or cycle: ' + prerequisite + ' -> ' + node.id);
    }
    seen.add(node.id);
  }
  return { nodes, exampleIds };
}

export function validateRegistryCurriculum(curriculum, registry) {
  const { nodes, exampleIds } = validateCurriculum(curriculum);
  const seen = new Set();
  for (const entry of registry) {
    const node = nodes.get(entry.dagNodeId);
    if (seen.has(entry.id) || !node || node.exampleId !== entry.id ||
        node.title !== entry.title || node.chapter !== entry.chapter || node.teachingOrder !== entry.teachingOrder ||
        !Array.isArray(entry.prerequisites) ||
        JSON.stringify(node.prerequisites) !== JSON.stringify(entry.prerequisites)) {
      throw new Error('Registry/curriculum mismatch: ' + entry.id);
    }
    seen.add(entry.id);
  }
  if (seen.size !== exampleIds.size || [...exampleIds].some(id => !seen.has(id))) {
    throw new Error('Missing registered curriculum example');
  }
}
