import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateCurriculum, validateRegistryCurriculum } from './course-curriculum.mjs';

const curriculum = JSON.parse(await readFile(new URL('../docs/course-curriculum.json', import.meta.url), 'utf8'));
const registry = JSON.parse(await readFile(new URL('../docs/example-registry.json', import.meta.url), 'utf8'));
const find = (data, id) => data.nodes.find(n => n.id === id);
const findEntry = (data, id) => data.find(n => n.id === id);

test('actual curriculum and registry agree; teaching sequence is topological', () => {
  validateRegistryCurriculum(curriculum, registry);
  assert.equal(find(curriculum, 'A040').chapter, 13);
  assert.deepEqual(new Set(find(curriculum, 'A040').prerequisites), new Set(['A020', 'A034']));
  assert.ok(find(curriculum, 'A008').teachingOrder < find(curriculum, 'A025').teachingOrder);
  assert.ok(find(curriculum, 'A020').teachingOrder < find(curriculum, 'A019').teachingOrder);
  assert.ok(find(curriculum, 'V103'));
});

test('reject duplicate node, example mapping, and teaching order', () => {
  for (const mutate of [
    data => data.nodes.push(structuredClone(data.nodes[0])),
    data => { find(data, 'A002').exampleId = '001'; },
    data => { find(data, 'A002').teachingOrder = find(data, 'A001').teachingOrder; },
  ]) {
    const data = structuredClone(curriculum);
    mutate(data);
    assert.throws(() => validateCurriculum(data));
  }
});

test('reject unknown, duplicate, backwards and cyclic prerequisites', () => {
  for (const prereqs of [['V999'], ['A001', 'A001'], ['A005']]) {
    const data = structuredClone(curriculum);
    find(data, 'A002').prerequisites = prereqs;
    // A005 is later and independent; a backwards dependency is invalid even if acyclic.
    assert.throws(() => validateCurriculum(data));
  }
  const data = structuredClone(curriculum);
  find(data, 'A001').prerequisites = ['A002'];
  assert.throws(() => validateCurriculum(data), /cycle/);
});

test('reject missing registry entries, duplicate IDs, wrong titles, chapters, orders and prerequisites', () => {
  for (const mutate of [
    data => data.pop(),
    data => data.push(structuredClone(data[0])),
    data => { findEntry(data, '040').title = 'Incorrect'; },
    data => { findEntry(data, '040').chapter = 12; },
    data => { findEntry(data, '040').teachingOrder++; },
    data => { findEntry(data, '040').prerequisites = ['A022']; },
    data => { findEntry(data, '040').dagNodeId = 'V103'; },
  ]) {
    const data = structuredClone(registry);
    mutate(data);
    assert.throws(() => validateRegistryCurriculum(curriculum, data));
  }
});
