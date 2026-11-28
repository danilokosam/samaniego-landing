/**
 * Configuración global del sitio: identidad, SEO por defecto y navegación.
 * Cambia aquí el nombre, textos y enlaces sin tocar los componentes.
 */
import type { Link, NavItem } from '@/types';

export const site = {
  name: 'Samaniego',
  title: 'Samaniego — Noticias y guía del municipio',
  description:
    'Noticias de Samaniego (Nariño), lugares destacados y cómo llegar. El portal del pueblo en un solo lugar.',
  lang: 'es',
  locale: 'es_CO',
  themeColor: '#182332',
  /** Imagen Open Graph por defecto (en /public). */
  ogImage: '/og-image.png',
} as const;

/** Navegación principal (iconos de src/lib/icons.ts). */
export const mainNav: NavItem[] = [
  { label: 'Inicio', href: '/', icon: 'home' },
  { label: 'Noticias', href: '/noticias', icon: 'newspaper' },
  { label: 'Fiestas', href: '/fiestas', icon: 'party' },
  { label: 'Mapa', href: '/mapa', icon: 'map' },
];

/** Enlaces del menú desplegable (solo móvil). */
export const menuLinks: Link[] = [
  { label: 'Noticias', href: '/noticias' },
  { label: 'Cómo llegar', href: '/mapa' },
  { label: 'Contacto', href: '#contacto' },
];

/** Enlaces del pie de página. */
export const footerLinks: Link[] = [
  { label: 'Noticias', href: '/noticias' },
  { label: 'Fiestas', href: '/fiestas' },
  { label: 'Experiencias', href: '/#experiencias' },
  { label: 'Mapa', href: '/mapa' },
];
