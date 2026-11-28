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

export { MOTION_QUERIES, prefersReducedMotion } from './motion';
export { gsap, ScrollTrigger };
