import assert from 'node:assert/strict';
import test from 'node:test';
import { createBoard, findFirstPair, sanitizeSeed } from '../src/core/engine.js';
import { clearFirstTargetPair, createInitialState } from '../src/core/state.js';

test('sanitizeSeed strips invalid chars and uppercases', () => {
  assert.equal(sanitizeSeed('ab-12$34!'), 'AB-1234');
});

test('createBoard is deterministic and guarantees a target-sum pair', () => {
  const b1 = createBoard('TEST42', 6, 6, 10);
  const b2 = createBoard('TEST42', 6, 6, 10);
  assert.deepEqual(b1.cells, b2.cells);
  assert.ok(findFirstPair(b1.cells, 10) !== null);
});

test('clearFirstTargetPair increments score and updates cells', () => {
  const initial = createInitialState('TEST42', 6, 6, 10);
  const next = clearFirstTargetPair(initial);
  assert.equal(next.cleared, true);
  assert.equal(next.score, 2);
  assert.equal(next.moves, 1);
});
