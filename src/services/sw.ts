// Service worker registration (PWA).
export function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  const base = import.meta.env.BASE_URL || '/';
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${base}sw.js`)
      .catch((err) => console.warn('SW registration failed', err));
  });
}
