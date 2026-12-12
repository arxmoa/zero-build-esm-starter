import { createBoard, findFirstPair, generateSeed, sanitizeSeed } from './engine.js';

export function createInitialState(seedInput = '', rows = 6, cols = 6, targetSum = 10) {
  const seed = sanitizeSeed(seedInput) || generateSeed();
  const board = createBoard(seed, rows, cols, targetSum);
  return {
    ...board,
    score: 0,
    moves: 0,
    lastStatus: '새 보드가 생성되었습니다.',
  };
}

export function clearFirstTargetPair(state) {
  const pair = findFirstPair(state.cells, state.targetSum);
  if (!pair) {
    return {
      ...state,
      lastStatus: '제거 가능한 조합이 없습니다.',
      cleared: false,
    };
  }
  const nextCells = state.cells.slice();
  const [i, j] = pair;
  const sum = nextCells[i] + nextCells[j];
  nextCells[i] = 0;
  nextCells[j] = 0;
  return {
    ...state,
    cells: nextCells,
    score: state.score + 2,
    moves: state.moves + 1,
    lastStatus: `칸 #${i + 1} + #${j + 2} = ${sum} 제거 (+2)`,
    cleared: true,
  };
}
