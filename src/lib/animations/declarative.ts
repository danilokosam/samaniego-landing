/**
 * Parallax con GSAP + ScrollTrigger (data-parallax). Se carga bajo demanda (ver loader.ts),
 * después del primer pintado: las animaciones de entrada (data-animate) NO dependen de GSAP
 * (ver reveal.ts), así el contenido nunca espera a descargar esta librería.
 *
 *   <div data-parallax="0.15">…</div>          ← intensidad 0–1
 *   <div data-parallax="0.1" data-parallax-trigger="#hero">…</div>
 */
import { gsap, ScrollTrigger, MOTION_QUERIES } from './gsap';

function num(value: string | undefined): number | undefined {
  if (value === undefined || value === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function parallaxElement(el: HTMLElement): void {
  const intensity = num(el.dataset.parallax) ?? 0.15;
  gsap.to(el, {
    yPercent: intensity * 100,
    ease: 'none',
    scrollTrigger: {
      trigger:
        (el.dataset.parallaxTrigger && document.querySelector(el.dataset.parallaxTrigger)) || el,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
}

/** Inicializa el parallax dentro de `root`. Devuelve una función de limpieza. */
export function initParallax(root: ParentNode = document): () => void {
  const mm = gsap.matchMedia();
  const parallax = root.querySelectorAll<HTMLElement>('[data-parallax]');
  mm.add(MOTION_QUERIES.ok, () => parallax.forEach(parallaxElement));
  ScrollTrigger.refresh();
  return () => mm.revert();
}
