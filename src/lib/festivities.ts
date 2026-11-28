/**
 * Utilidades de fiestas: foto representativa de cada fiesta (tomada de la galería).
 */
import { gallery } from '@data/gallery';
import type { NewsImage } from '@/types';

/** Foto de la galería que representa cada fiesta. */
const COVER_BY_FESTIVITY: Record<string, string> = {
  'concurso-departamental-de-bandas': 'bandas-concierto-noche',
  'carnaval-de-negros-y-blancos': 'carnaval-carroza-2024',
};

export function getFestivityImage(slug: string): NewsImage | undefined {
  const item = gallery.find((g) => g.id === COVER_BY_FESTIVITY[slug]);
  if (!item) return undefined;
  return {
    src: item.src,
    alt: item.alt,
    credit: {
      author: item.author,
      license: item.license,
      licenseUrl: item.licenseUrl,
      sourceUrl: item.sourceUrl,
    },
  };
}
