/**
 * Menú fijo al hacer scroll.
 *
 * El header vive dentro del marco (con overflow oculto), donde `position: sticky` no funciona.
 * Un sentinel al final del header indica cuándo sale de la vista: entonces el header recibe
 * `data-stuck` (CSS lo pasa a `fixed` como barra compacta) y el contenedor conserva su altura
 * para que el contenido no salte.
 *
 * Marcado: [data-sticky-root] > [data-sticky-sentinel] + [data-sticky-header]
 */
export interface StickyHeaderDeps {
  IntersectionObserver?: typeof IntersectionObserver;
}

export function initStickyHeader(root: HTMLElement, deps: StickyHeaderDeps = {}): () => void {
  const header = root.querySelector<HTMLElement>('[data-sticky-header]');
  const sentinel = root.querySelector<HTMLElement>('[data-sticky-sentinel]');
  const Observer = deps.IntersectionObserver ?? globalThis.IntersectionObserver;
  if (!header || !sentinel || !Observer) return () => {};

  const setStuck = (stuck: boolean) => {
    if (stuck === header.hasAttribute('data-stuck')) return;
    if (stuck) {
      root.style.minHeight = `${root.offsetHeight}px`;
      header.setAttribute('data-stuck', '');
    } else {
      header.removeAttribute('data-stuck');
      root.style.minHeight = '';
    }
  };

  const observer = new Observer(([entry]) => {
    if (!entry) return;
    // Solo se fija si el sentinel salió por ARRIBA (no si aún está por debajo de la vista).
    setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0);
  });
  observer.observe(sentinel);
  return () => observer.disconnect();
}
