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
export type ThumbnailTone = 'gold' | 'blue' | 'dusk';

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
}

export interface Weather {
  title: string;
  temperature: number;
  condition: string;
  icon: IconName;
  high: number;
  low: number;
  stats: { icon: IconName; label: string; value: string }[];
  href: string;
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
  category: NewsCategory;
  /** Fecha de publicación ISO (YYYY-MM-DD). */
  date: string;
  image?: ImageMetadata;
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

export interface SeoProps {
  title?: string;
  description?: string;
  /** Ruta absoluta o URL de la imagen Open Graph. */
  image?: string;
  noindex?: boolean;
}
