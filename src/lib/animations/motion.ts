/** Media queries de movimiento (sin dependencias: se puede importar sin cargar GSAP). */
export const MOTION_QUERIES = {
  ok: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const;

/** true si el usuario prefiere movimiento reducido. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(MOTION_QUERIES.reduce).matches;
}
