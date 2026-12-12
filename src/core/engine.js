const SEED_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function sanitizeSeed(raw) {
  if (!raw) return '';
  return String(raw).toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12);
}

export function generateSeed(length = 6) {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    const idx = Math.floor(Math.random() * SEED_ALPHABET.length);
    out += SEED_ALPHABET[idx];
  }
  return out;
}

export function createRng(seedStr) {
  let h = 2166136261 >>> 0;
  const s = String(seedStr || 'STARTER');
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0 || 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createBoard(seed, rows = 6, cols = 6, targetSum = 10) {
  const rng = createRng(seed);
  const total = rows * cols;
  const cells = new Array(total);
  for (let i = 0; i < total; i += 1) {
    cells[i] = 1 + Math.floor(rng() * 9);
  }
  if (total >= 2) {
    const a = 1 + Math.floor(rng() * Math.min(9, targetSum - 1));
    cells[0] = a;
    cells[1] = targetSum - a;
  }
  return { seed, rows, cols, targetSum, cells };
}

export function findFirstPair(cells, targetSum = 10) {
  for (let i = 0; i < cells.length; i += 1) {
    if (cells[i] <= 0) continue;
    for (let j = i + 1; j < cells.length; j += 1) {
      if (cells[j] > 0 && cells[i] + cells[j] === targetSum) {
        return [i, j];
      }
    }
  }
  return null;
}
