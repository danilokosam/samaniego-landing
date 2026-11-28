/**
 * Contenido de la página de inicio.
 *
 * ⚠️ CONTENIDO DE EJEMPLO: textos, valoraciones y clima son placeholders realistas.
 * Sustitúyelos por datos reales (o conéctalos a una API / Content Collection) sin tocar los componentes.
 * Para usar fotos en las experiencias: añade la imagen en src/assets/images/ e impórtala en `image`.
 */
import { searchUrl } from '@lib/maps/urls';
import type { ActionItem, Experience, Hero, Link, MapPreview, Weather } from '@/types';

export const hero: Hero = {
  eyebrow: 'Portal del municipio',
  title: 'Samaniego',
  location: 'Nariño, Colombia',
  description:
    'Lo que pasa en el pueblo, los lugares mejor valorados y cómo llegar, en un solo lugar. Montañas, música y tradición en los Andes de Nariño.',
  primaryAction: { label: 'Ver noticias', href: '/noticias' },
  secondaryAction: { label: 'Cómo llegar', href: '/mapa' },
};

export const experiences: Experience[] = [
  {
    title: 'Senderismo por la cordillera',
    category: 'Naturaleza',
    detail: '3 h',
    rating: 4.9,
    reviews: 312,
    href: '#experiencias',
    icon: 'mountain',
    tone: 'blue',
  },
  {
    title: 'Plaza principal al atardecer',
    category: 'Cultura',
    detail: 'Centro',
    rating: 4.7,
    reviews: 198,
    href: '#experiencias',
    icon: 'sparkles',
    tone: 'dusk',
  },
  {
    title: 'Ruta gastronómica local',
    category: 'Gastronomía',
    detail: '2 h',
    rating: 4.8,
    reviews: 154,
    href: '#experiencias',
    icon: 'utensils',
    tone: 'gold',
  },
  {
    title: 'Miradores y fotografía',
    category: 'Paisajes',
    detail: '1,5 h',
    rating: 4.6,
    reviews: 121,
    href: '#experiencias',
    icon: 'camera',
    tone: 'blue',
  },
];

export const weather: Weather = {
  title: 'Clima ahora',
  temperature: 18,
  condition: 'Parcialmente nublado',
  icon: 'cloud-sun',
  high: 21,
  low: 12,
  stats: [
    { icon: 'droplets', label: 'Humedad', value: '72%' },
    { icon: 'wind', label: 'Viento', value: '8 km/h' },
  ],
  href: '#clima',
};

export const mapPreview: MapPreview = {
  title: 'Mapa de Samaniego',
  caption: 'Nariño, Colombia',
  href: '/mapa',
};

/** Atajos de la barra inferior. */
export const actions: ActionItem[] = [
  { label: 'Noticias', description: 'Lo último del pueblo', icon: 'newspaper', href: '/noticias' },
  {
    label: 'Restaurantes',
    description: 'Ver en Google Maps',
    icon: 'utensils',
    href: searchUrl('restaurantes en Samaniego, Nariño'),
  },
];

/** Acción principal: llegar a Samaniego (navegación con Google Maps). */
export const directions: Link & { description: string } = {
  label: 'Cómo llegar',
  description: 'Ruta desde tu ubicación',
  href: '/mapa',
};
