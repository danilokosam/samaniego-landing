/**
 * Animaciones de entrada declarativas (data-animate) con transiciones CSS + IntersectionObserver.
 * No dependen de GSAP: el contenido aparece en cuanto se pinta la página, sin esperar a descargar
 * ninguna librería. Los estados inicial/final de cada preset están en src/styles/base.css.
 *
 *   <div data-animate="fade-up">…</div>
 *   <ul data-animate="fade-up" data-animate-stagger="0.08">…</ul>   ← anima los hijos en cascada
 *   <h1 data-animate="blur-in" data-animate-trigger="load" data-animate-delay="0.2">…</h1>
 *
 * Estados (data-revealed): sin atributo → oculto · "in" → transición al estado final ·
 * "done" → estilos de entrada retirados (para no interferir con hover/transiciones propias).
 */
import { prefersReducedMotion } from './motion';
import { isPresetName } from './presets';

const DEFAULT_DURATION = 0.8;
/** Equivalente a ScrollTrigger `start: 'top 88%'`. */
const ROOT_MARGIN = '0px 0px -12% 0px';

interface RevealOptions {
  reducedMotion?: boolean;
  /** Cuándo aplicar el estado final (por defecto, tras dos frames para que la transición arranque). */
  schedule?: (callback: () => void) => void;
}

function num(value: string | undefined): number | undefined {
  if (value === undefined || value === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

const nextFrames = (callback: () => void) =>
  requestAnimationFrame(() => requestAnimationFrame(callback));

export function initReveal(root: ParentNode = document, options: RevealOptions = {}): void {
  const { reducedMotion = prefersReducedMotion(), schedule = nextFrames } = options;
  if (reducedMotion) return;

  const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-animate]'));

  function reveal(el: HTMLElement): void {
    if (el.dataset.revealed) return;
    const delay = num(el.dataset.animateDelay) ?? 0;
    const duration = num(el.dataset.animateDuration) ?? DEFAULT_DURATION;
    const stagger = num(el.dataset.animateStagger);
    const count = stagger !== undefined ? el.children.length : 1;
    const total = delay + (stagger ?? 0) * (count - 1) + duration;

    schedule(() => {
      el.dataset.revealed = 'in';
      globalThis.setTimeout(() => (el.dataset.revealed = 'done'), total * 1000 + 150);
    });
  }

  const observer =
    typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              observer?.unobserve(entry.target);
              reveal(entry.target as HTMLElement);
            }
          },
          { rootMargin: ROOT_MARGIN },
        );

  for (const el of elements) {
    if (!isPresetName(el.dataset.animate) && import.meta.env.DEV) {
      console.warn(`[animations] preset desconocido: "${el.dataset.animate}"`, el);
    }
    const delay = num(el.dataset.animateDelay) ?? 0;
    const duration = num(el.dataset.animateDuration);
    const stagger = num(el.dataset.animateStagger);
    if (duration !== undefined) el.style.setProperty('--reveal-duration', `${duration}s`);

    if (stagger !== undefined) {
      Array.from(el.children).forEach((child, index) => {
        const value = Math.round((delay + index * stagger) * 1000) / 1000;
        (child as HTMLElement).style.setProperty('--reveal-delay', `${value}s`);
      });
    } else if (delay) {
      el.style.setProperty('--reveal-delay', `${delay}s`);
    }

    if (el.dataset.animateTrigger === 'load' || !observer) reveal(el);
    else observer.observe(el);
  }

  const doc = (root as Node).ownerDocument ?? (root as Document);
  doc.documentElement.classList.add('motion-ready');
}
