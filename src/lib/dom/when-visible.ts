/**
 * Ejecuta `callback` una sola vez cuando `el` se acerca al viewport (IntersectionObserver).
 * Útil para diferir trabajo caro (peticiones, widgets) hasta que el usuario vaya a verlo.
 * Sin soporte de IntersectionObserver, se ejecuta de inmediato.
 */
export function whenNearViewport(
  el: Element,
  callback: () => void,
  { rootMargin = '200px' }: { rootMargin?: string } = {},
): void {
  if (typeof IntersectionObserver === 'undefined') {
    callback();
    return;
  }
  let done = false;
  const observer = new IntersectionObserver(
    (entries) => {
      if (done || !entries.some((entry) => entry.isIntersecting)) return;
      done = true;
      observer.disconnect();
      callback();
    },
    { rootMargin },
  );
  observer.observe(el);
}
