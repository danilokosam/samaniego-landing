/**
 * Foto del hero detectada automáticamente en src/assets/images/hero.*
 * Para añadirla: `bun run hero:prepare ruta/a/la/foto.jpg` (ver docs/HERO_PHOTO.md).
 * Sin foto, SceneBackground usa la ilustración original animada SamaniegoScene.
 */
import { pickHeroImage } from '@lib/hero';
import type { PhotoCreditInfo } from '@/types';

const modules = import.meta.glob<ImageMetadata>(
  '/src/assets/images/hero.{avif,webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  },
);

export const heroImage = pickHeroImage(modules);

/** Texto alternativo de la foto (descríbela cuando la añadas). */
export const heroAlt = 'Vista panorámica de Samaniego, Nariño';

/**
 * Crédito de la foto (obligatorio si la licencia lo exige, p. ej. CC BY).
 * Ejemplo: { author: 'Nombre', license: 'CC BY 4.0', url: 'https://…' }
 */
export const heroCredit: PhotoCreditInfo | undefined = undefined;
