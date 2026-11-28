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
export const heroAlt =
  'Vista panorámica del casco urbano de Samaniego con la iglesia de dos torres y las montañas';

/**
 * Crédito de la foto (obligatorio si la licencia lo exige, p. ej. CC BY).
 * Ejemplo: { author: 'Nombre', license: 'CC BY 4.0', url: 'https://…' }
 */
export const heroCredit: PhotoCreditInfo | undefined = {
  author: 'El Tiempo',
  license: 'foto provisional, derechos de su autor',
  url: 'https://www.eltiempo.com/colombia/otras-ciudades/alerta-en-narino-por-desplazamiento-de-mas-de-200-personas-en-samaniego-795008',
};
