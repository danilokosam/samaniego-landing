/**
 * Foto del hero: selección automática y plan de mejora de resolución.
 * La foto se coloca en src/assets/images/hero.(avif|webp|jpg|jpeg|png) —o se genera con
 * `bun run hero:prepare <foto>`— y la página la usa sin tocar código.
 */

export const HERO_TARGET_WIDTH = 2560;
export const HERO_MAX_UPSCALE = 3;
export const HERO_OUTPUT = 'src/assets/images/hero.jpg';

const PREFERENCE = ['avif', 'webp', 'jpg', 'jpeg', 'png'];

const extensionOf = (path: string) => path.split('.').pop()?.toLowerCase() ?? '';

/** Elige la foto (resultado de import.meta.glob) priorizando formatos modernos. */
export function pickHeroImage(modules: Record<string, ImageMetadata>): ImageMetadata | undefined {
  const rank = (path: string) => {
    const index = PREFERENCE.indexOf(extensionOf(path));
    return index === -1 ? PREFERENCE.length : index;
  };
  const [first] = Object.entries(modules).sort(([a], [b]) => rank(a) - rank(b));
  return first?.[1];
}

export interface HeroResizePlan {
  upscale: boolean;
  width: number;
  height: number;
  factor: number;
  warning: string | undefined;
}

/** Calcula si hay que ampliar la foto hasta HERO_TARGET_WIDTH (manteniendo la proporción). */
export function planHeroResize(
  { width, height }: { width: number; height: number },
  target = HERO_TARGET_WIDTH,
): HeroResizePlan {
  if (width >= target) return { upscale: false, width, height, factor: 1, warning: undefined };
  const factor = target / width;
  return {
    upscale: true,
    width: target,
    height: Math.round(height * factor),
    factor: Math.round(factor * 100) / 100,
    warning:
      factor > HERO_MAX_UPSCALE
        ? `La foto es pequeña (${width}px): ampliarla ${factor.toFixed(1)}× reduce la calidad. Usa una de mayor resolución si puedes.`
        : undefined,
  };
}
