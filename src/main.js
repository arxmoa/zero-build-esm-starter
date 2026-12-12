import { clearFirstTargetPair, createInitialState } from './core/state.js';
import { renderHudAndBoard } from './ui/hud.js';
import { loadPrefs, savePrefs } from './platform/storage.js';
import { initPwa } from './platform/pwa.js';

const refs = {
  themeBtn: document.getElementById('theme-btn'),
  resetBtn: document.getElementById('reset-btn'),
  demoClearBtn: document.getElementById('demo-clear-btn'),
  seedEl: document.getElementById('hud-seed'),
  scoreEl: document.getElementById('hud-score'),
  movesEl: document.getElementById('hud-moves'),
  statusEl: document.getElementById('status-text'),
  boardGrid: document.getElementById('board-grid'),
  toastEl: document.getElementById('app-toast'),
};

const prefs = loadPrefs();
let gameState = createInitialState();
let toastTimer = null;

function showToast(msg) {
  if (!refs.toastEl) return;
  window.clearTimeout(toastTimer);
  refs.toastEl.textContent = msg;
  refs.toastEl.hidden = false;
  toastTimer = window.setTimeout(() => {
    refs.toastEl.hidden = true;
  }, 2400);
}

function applyTheme(theme) {
  const next = theme === 'slate' ? 'slate' : 'cream';
  prefs.theme = next;
  document.documentElement.dataset.theme = next;
  if (refs.themeBtn) {
    refs.themeBtn.textContent = next === 'slate' ? '크림 전환' : '다크 전환';
  }
  savePrefs(prefs);
}

function syncView() {
  renderHudAndBoard(refs, gameState);
}

refs.themeBtn?.addEventListener('click', () => {
  applyTheme(prefs.theme === 'slate' ? 'cream' : 'slate');
});

refs.resetBtn?.addEventListener('click', () => {
  gameState = createInitialState();
  syncView();
  showToast(`새 시드 #${gameState.seed}`);
});

refs.demoClearBtn?.addEventListener('click', () => {
  gameState = clearFirstTargetPair(gameState);
  syncView();
  showToast(gameState.lastStatus);
});

applyTheme(prefs.theme);
syncView();
initPwa(showToast);
