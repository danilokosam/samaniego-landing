/**
 * Skeletons de carga: cada contenedor con `data-skeleton` muestra un brillo (utilidad `skeleton`)
 * hasta que su imagen o iframe termina de cargar (o falla); entonces recibe `data-loaded` y el
 * contenido aparece con un fundido (ver src/styles/base.css).
 *
 *   <div data-skeleton class="skeleton"><img …></div>
 */
type Media = HTMLImageElement | HTMLIFrameElement;

function isReady(media: Media): boolean {
  if (media.tagName !== 'IMG') return false;
  const img = media as HTMLImageElement;
  return img.complete && img.naturalWidth > 0;
}

export function initSkeletons(root: ParentNode = document): void {
  for (const wrapper of root.querySelectorAll<HTMLElement>('[data-skeleton]')) {
    if (wrapper.dataset.loaded !== undefined) continue;
    const media = wrapper.querySelector<Media>('img, iframe');
    const done = () => (wrapper.dataset.loaded = '');
    if (!media || isReady(media)) {
      done();
      continue;
    }
    media.addEventListener('load', done, { once: true });
    media.addEventListener('error', done, { once: true });
  }
}
