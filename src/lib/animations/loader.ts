/**
 * Carga diferida del motor de animaciones: GSAP (~110 KB) va en su propio chunk y
 * solo se descarga si el usuario no prefiere movimiento reducido.
 */
import { MOTION_QUERIES } from './motion';

type Engine = { initDeclarativeAnimations: () => unknown };

export async function loadAnimations({
  reducedMotion = typeof window !== 'undefined' && window.matchMedia(MOTION_QUERIES.reduce).matches,
  importer = () => import('./declarative') as Promise<Engine>,
}: { reducedMotion?: boolean; importer?: () => Promise<Engine> } = {}): Promise<boolean> {
  if (reducedMotion) return false;
  const engine = await importer();
  engine.initDeclarativeAnimations();
  return true;
}
