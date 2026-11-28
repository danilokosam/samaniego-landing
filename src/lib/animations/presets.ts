/**
 * Presets de animación de entrada.
 * Cada preset define el estado inicial (`from`) y, opcionalmente, ajustes del estado final (`to`).
 * El estado final siempre incluye `autoAlpha: 1` y transformaciones a 0.
 *
 * Para añadir uno nuevo: agrega la clave a `presets` y úsalo con data-animate="<clave>".
 */

// `gsap` es un namespace global de tipos que declara el paquete gsap.
type Vars = gsap.TweenVars;

export interface AnimationPreset {
  from: Vars;
  to?: Vars;
}

const DISTANCE = 24; // px: desplazamiento sutil

export const presets = {
  'fade-in': {
    from: { autoAlpha: 0 },
  },
  'fade-up': {
    from: { autoAlpha: 0, y: DISTANCE },
  },
  'fade-down': {
    from: { autoAlpha: 0, y: -DISTANCE },
  },
  'slide-left': {
    from: { autoAlpha: 0, x: DISTANCE * 1.5 },
  },
  'slide-right': {
    from: { autoAlpha: 0, x: -DISTANCE * 1.5 },
  },
  'scale-in': {
    from: { autoAlpha: 0, scale: 0.96 },
    to: { ease: 'expo.out' },
  },
  'blur-in': {
    from: { autoAlpha: 0, filter: 'blur(12px)', y: DISTANCE / 2 },
    to: { filter: 'blur(0px)', duration: 1.1 },
  },
} satisfies Record<string, AnimationPreset>;

export type PresetName = keyof typeof presets;

export function isPresetName(value: string | undefined): value is PresetName {
  return value !== undefined && value in presets;
}

/**
 * Construye el estado final neutro para un preset.
 * `clearProps` elimina los estilos inline al terminar para que las transiciones CSS de hover
 * (p. ej. glass-interactive) vuelvan a funcionar. `visibility` se conserva a propósito.
 */
export function toVars(preset: AnimationPreset): Vars {
  return {
    autoAlpha: 1,
    x: 0,
    y: 0,
    scale: 1,
    clearProps: 'transform,filter,opacity',
    ...preset.to,
  };
}
