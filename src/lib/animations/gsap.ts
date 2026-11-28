/**
 * Punto único de configuración de GSAP.
 * Importa `gsap` y los plugins SIEMPRE desde aquí para que se registren una sola vez.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Valores por defecto alineados con el sistema de diseño (motion: sutil y elegante). */
gsap.defaults({
  duration: 0.8,
  ease: 'power3.out',
});

/** Media queries reutilizables con gsap.matchMedia(). */
export const MOTION_QUERIES = {
  ok: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const;

/** true si el usuario prefiere movimiento reducido. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(MOTION_QUERIES.reduce).matches;
}

export { gsap, ScrollTrigger };
