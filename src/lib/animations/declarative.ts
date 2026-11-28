/**
 * Animaciones declarativas basadas en atributos data-*.
 *
 *   <div data-animate="fade-up">…</div>
 *   <ul data-animate="fade-up" data-animate-stagger="0.08">…</ul>   ← anima los hijos en cascada
 *   <h1 data-animate="blur-in" data-animate-trigger="load" data-animate-delay="0.2">…</h1>
 *   <div data-parallax="0.15">…</div>                                ← parallax suave con el scroll
 *
 * Atributos:
 *   data-animate           Nombre del preset (ver presets.ts).
 *   data-animate-trigger   "scroll" (por defecto: al entrar en viewport) | "load" (al cargar).
 *   data-animate-delay     Segundos de retraso.
 *   data-animate-duration  Duración en segundos.
 *   data-animate-stagger   Si existe, anima los hijos directos con ese intervalo (s).
 *   data-parallax          Intensidad (0–1). Desplaza el elemento en Y al hacer scroll.
 *
 * Con prefers-reduced-motion: reduce, todo se muestra al instante y no hay parallax.
 */
import { gsap, ScrollTrigger, MOTION_QUERIES } from './gsap';
import { isPresetName, presets, toVars } from './presets';

const READY_CLASS = 'motion-ready';

function num(value: string | undefined): number | undefined {
  if (value === undefined || value === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function animateElement(el: HTMLElement): void {
  const name = el.dataset.animate;
  if (!isPresetName(name)) {
    if (import.meta.env.DEV) console.warn(`[animations] preset desconocido: "${name}"`, el);
    gsap.set(el, { autoAlpha: 1 });
    return;
  }

  const preset = presets[name];
  const stagger = num(el.dataset.animateStagger);
  const targets = stagger !== undefined ? Array.from(el.children) : el;

  // Con stagger, el contenedor se muestra y se animan sus hijos.
  if (stagger !== undefined) gsap.set(el, { autoAlpha: 1 });

  const vars: gsap.TweenVars = {
    ...toVars(preset),
    delay: num(el.dataset.animateDelay) ?? 0,
    stagger: stagger ?? 0,
  };
  const duration = num(el.dataset.animateDuration);
  if (duration !== undefined) vars.duration = duration;

  if (el.dataset.animateTrigger !== 'load') {
    vars.scrollTrigger = { trigger: el, start: 'top 88%', once: true };
  }

  gsap.fromTo(targets, preset.from, vars);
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

/**
 * Inicializa las animaciones declarativas dentro de `root`.
 * Devuelve una función de limpieza (útil si se añade View Transitions / ClientRouter).
 */
export function initDeclarativeAnimations(root: ParentNode = document): () => void {
  const mm = gsap.matchMedia();
  const animated = root.querySelectorAll<HTMLElement>('[data-animate]');
  const parallax = root.querySelectorAll<HTMLElement>('[data-parallax]');

  mm.add(MOTION_QUERIES.ok, () => {
    animated.forEach(animateElement);
    parallax.forEach(parallaxElement);
  });

  mm.add(MOTION_QUERIES.reduce, () => {
    gsap.set(animated, { autoAlpha: 1 });
  });

  document.documentElement.classList.add(READY_CLASS);
  ScrollTrigger.refresh();

  return () => mm.revert();
}
