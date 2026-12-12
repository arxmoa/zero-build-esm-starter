export function initPwa(onNotify) {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }
  const register = () => {
    navigator.serviceWorker
      .register('./sw.js', { scope: './' })
      .then((reg) => {
        if (reg.waiting && typeof onNotify === 'function') {
          onNotify('새 버전이 준비되었습니다.');
        }
      })
      .catch(() => {});
  };
  if (document.readyState === 'complete') {
    register();
  } else {
    window.addEventListener('load', register, { once: true });
  }
}
