export function renderHudAndBoard(refs, state) {
  refs.seedEl.textContent = state.seed;
  refs.scoreEl.textContent = String(state.score);
  refs.movesEl.textContent = String(state.moves);
  refs.statusEl.textContent = state.lastStatus;

  refs.boardGrid.style.gridTemplateColumns = `repeat(${state.cols}, minmax(0, 1fr))`;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < state.cells.length; i += 1) {
    const val = state.cells[i];
    const div = document.createElement('div');
    div.className = val > 0 ? 'cell-tile' : 'cell-tile is-empty';
    div.textContent = val > 0 ? String(val) : '';
    frag.appendChild(div);
  }
  refs.boardGrid.replaceChildren(frag);
}
