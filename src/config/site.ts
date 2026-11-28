/**
 * Configuración global del sitio: identidad, SEO por defecto y navegación.
 * Cambia aquí el nombre, textos y enlaces sin tocar los componentes.
 */
import type { Link, NavItem } from '@/types';

export const site = {
  name: 'Samaniego',
  title: 'Samaniego — Explora el destino',
  description:
    'Descubre experiencias, rutas y lugares para planear tu viaje. Una guía inmersiva para explorar el destino a tu ritmo.',
  lang: 'es',
  locale: 'es_CO',
  themeColor: '#182332',
  /** Imagen Open Graph por defecto (en /public). */
  ogImage: '/og-image.png',
} as const;

/** Navegación principal (iconos de src/lib/icons.ts). */
export const mainNav: NavItem[] = [
  { label: 'Inicio', href: '#inicio', icon: 'home' },
  { label: 'Explorar', href: '#experiencias', icon: 'compass' },
  { label: 'Mapa', href: '#mapa', icon: 'map' },
  { label: 'Guardados', href: '#guardados', icon: 'heart' },
];

/** Enlaces secundarios del menú desplegable. */
export const menuLinks: Link[] = [
  { label: 'Planear viaje', href: '#planear' },
  { label: 'Sobre el destino', href: '#inicio' },
  { label: 'Contacto', href: '#contacto' },
];

/** Enlaces del pie de página. */
export const footerLinks: Link[] = [
  { label: 'Experiencias', href: '#experiencias' },
  { label: 'Mapa', href: '#mapa' },
  { label: 'Contacto', href: '#contacto' },
];
