/**
 * Utilidades de SEO: URL pública del sitio y datos estructurados (JSON-LD, schema.org).
 * Ver docs/SEO.md.
 */
import { SAMANIEGO } from '@config/location';
import { site } from '@config/site';

export { resolveSiteUrl } from './site-url';

export type JsonLd = Record<string, unknown> & { '@type': string };

/** WebSite: nombre, descripción e idioma del portal. */
export function websiteJsonLd({ url }: { url?: string } = {}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    alternateName: site.title,
    description: site.description,
    inLanguage: site.lang,
    ...(url && { url }),
  };
}

/** El municipio como destino turístico, con coordenadas reales (OpenStreetMap). */
export function destinationJsonLd({ url, image }: { url?: string; image?: string } = {}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: 'Samaniego',
    description:
      'Municipio de los Andes de Nariño (Colombia), conocido por su música de bandas y sus paisajes de montaña.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Samaniego',
      addressRegion: 'Nariño',
      addressCountry: 'CO',
    },
    geo: { '@type': 'GeoCoordinates', latitude: SAMANIEGO.lat, longitude: SAMANIEGO.lng },
    ...(url && { url }),
    ...(image && { image }),
  };
}
