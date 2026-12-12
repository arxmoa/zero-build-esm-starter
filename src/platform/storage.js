const STORAGE_KEY = 'zero_build_esm_starter_v1';

export function loadPrefs() {
  const fallback = { theme: 'cream' };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      theme: parsed.theme === 'slate' ? 'slate' : 'cream',
    };
  } catch {
    return fallback;
  }
}

export function savePrefs(prefs) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      theme: prefs.theme === 'slate' ? 'slate' : 'cream',
    }));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
