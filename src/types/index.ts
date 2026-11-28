/**
 * Tipos compartidos del proyecto.
 *   import type { NavItem } from '@/types';
 */
import type { IconName } from '@lib/icons';

/** Imagen local optimizable (astro:assets) o URL remota. */
export type ImageSource = ImageMetadata | string;

export interface Link {
  label: string;
  href: string;
}

export interface NavItem extends Link {
  icon: IconName;
}

/** Tonos de los thumbnails de respaldo (cuando no hay imagen). */
export type ThumbnailTone = 'warm' | 'blue' | 'dusk';

/** Lugar destacado (Google Places en vivo o respaldo de OpenStreetMap). */
export interface PlaceSummary {
  id: string;
  name: string;
  /** Tipo legible: "Parque", "Iglesia"… */
  category: string;
  icon: IconName;
  /** Enlace a la ficha del lugar en Google Maps. */
  href: string;
  /** Solo con datos reales de Google: nunca se inventan valoraciones. */
  rating?: number;
  reviews?: number;
  review?: { text: string; author: string };
  /** Valoración/reseña de ejemplo (no real): la interfaz lo indica. */
  sample?: boolean;
}

export interface MapPreview {
  title: string;
  caption: string;
  href: string;
}

export interface ActionItem extends Link {
  description: string;
  icon: IconName;
}

export interface Hero {
  eyebrow: string;
  title: string;
  location: string;
  description: string;
  primaryAction: Link;
  secondaryAction: Link;
}

export type NewsCategory =
  | 'Comunidad'
  | 'Cultura'
  | 'Deportes'
  | 'Obras'
  | 'Educación'
  | 'Salud'
  | 'Agro'
  | 'Medio ambiente';

export interface NewsItem {
  slug: string;
  title: string;
  description: string;
  /** Párrafos del artículo completo. */
  body: string[];
  category: NewsCategory;
  /** Fecha de publicación ISO (YYYY-MM-DD). */
  date: string;
  image?: ImageMetadata;
  /** Noticia de ejemplo (no real): la interfaz y la tarjeta al compartir lo indican. */
  sample?: boolean;
}

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface Destination extends GeoPoint {
  id: string;
  name: string;
}

export type TravelMode = 'driving' | 'walking';

export interface PhotoCreditInfo {
  author: string;
  license?: string;
  url?: string;
}

export interface Festivity {
  slug: string;
  name: string;
  /** Cuándo se celebra (texto legible). */
  period: string;
  place: string;
  icon: IconName;
  summary: string;
  description: string[];
  highlights: string[];
  sources: Link[];
}

export interface ImageCredit {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

/** Foto de una card (noticia o fiesta) con su crédito. */
export interface NewsImage {
  src: ImageMetadata;
  alt: string;
  credit: ImageCredit;
}

export interface GalleryImage {
  id: string;
  src: ImageMetadata;
  alt: string;
  title: string;
  /** Lugar/evento real de la foto (p. ej. "Imagen ilustrativa · …"). */
  place: string;
  /** slug de la fiesta (src/data/festivities.ts). */
  festivity: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export interface SeoProps {
  title?: string;
  description?: string;
  /** Ruta absoluta o URL de la imagen Open Graph (1200×630 recomendado). */
  image?: string;
  /** Texto alternativo de la imagen para compartir. */
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** og:type: `website` (por defecto) o `article`. */
  type?: 'website' | 'article';
  /** Fecha de publicación ISO (solo `article`). */
  publishedTime?: string;
  noindex?: boolean;
  /** Bloques JSON-LD (schema.org) para esta página. */
  jsonLd?: Record<string, unknown>[];
}
