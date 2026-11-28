/**
 * Carga diferida de GSAP: solo hace falta para el parallax (data-parallax). Va en su propio chunk
 * y no se descarga si el usuario prefiere movimiento reducido o si la página no tiene parallax.
 */
import { prefersReducedMotion } from './motion';

type Engine = { initParallax: () => unknown };

export async function loadAnimations({
  reducedMotion = prefersReducedMotion(),
  hasParallax = typeof document !== 'undefined' && !!document.querySelector('[data-parallax]'),
  importer = () => import('./declarative') as Promise<Engine>,
}: {
  reducedMotion?: boolean;
  hasParallax?: boolean;
  importer?: () => Promise<Engine>;
} = {}): Promise<boolean> {
  if (reducedMotion || !hasParallax) return false;
  const engine = await importer();
  engine.initParallax();
  return true;
}
