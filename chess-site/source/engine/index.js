// Lazy entry point. Import this tiny file in your site; the heavy module —
// Three.js, GSAP, chess.js and the point clouds — loads after first paint,
// when the browser is idle, and only if WebGL is available. Without WebGL
// (or on context loss / data-saver) a composed static image is shown instead.

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

const idle = () => new Promise((resolve) => {
  const go = () => (window.requestIdleCallback ? requestIdleCallback(resolve, { timeout: 1200 }) : setTimeout(resolve, 150));
  if (document.readyState === 'complete') go();
  else window.addEventListener('load', go, { once: true });
});

/** Static, composed fallback: the signature queen, set right of the copy. */
export function showFallback({ fallbackImage, colors = {}, zIndex = -1 } = {}) {
  if (!fallbackImage || document.querySelector('.blitz-chess-fallback')) return null;
  const el = document.createElement('div');
  el.className = 'blitz-chess-fallback';
  el.setAttribute('aria-hidden', 'true');
  Object.assign(el.style, {
    position: 'fixed', inset: '0', zIndex: String(zIndex), pointerEvents: 'none',
    background: `${colors.background || '#f4f2ee'} url("${fallbackImage}") no-repeat right center / cover`,
  });
  document.body.prepend(el);
  return el;
}

/**
 * @param {object} [options] see README — sections, sync, colors, camera, fallbackImage …
 * @returns {Promise<null | { canvas, game, timeline, progress, ply, boardSnapshot(), refresh(), destroy() }>}
 */
export async function loadBlitzChess(options = {}) {
  if (typeof window === 'undefined') return null;
  const saveData = navigator.connection?.saveData && !options.ignoreSaveData;
  if (options.forceFallback || !hasWebGL() || saveData) { showFallback(options); return null; }
  await idle();
  try {
    const { createBlitzChess } = await import('./scene.js');
    const api = createBlitzChess(options);
    api.canvas.addEventListener('blitzchess:contextlost', () => { api.canvas.style.opacity = '0'; showFallback(options); });
    return api;
  } catch (err) {
    console.warn('[blitz-chess] falling back to static image', err);
    showFallback(options);
    return null;
  }
}

export default loadBlitzChess;
