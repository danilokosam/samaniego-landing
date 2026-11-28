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

export interface SeoProps {
  title?: string;
  description?: string;
  /** Ruta absoluta o URL de la imagen Open Graph. */
  image?: string;
  noindex?: boolean;
}
