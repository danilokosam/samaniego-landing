/**
 * Contenido de la página de inicio.
 *
 * ⚠️ CONTENIDO DE EJEMPLO: textos, valoraciones y clima son placeholders realistas.
 * Sustitúyelos por datos reales (o conéctalos a una API / Content Collection) sin tocar los componentes.
 * Para usar fotos en las experiencias: añade la imagen en src/assets/images/ e impórtala en `image`.
 */
import type { ActionItem, Experience, Hero, Link, MapPreview, Weather } from '@/types';

export const hero: Hero = {
  eyebrow: 'Destino destacado',
  title: 'Samaniego',
  location: 'Nariño, Colombia',
  description:
    'Montañas, tradición y cielos abiertos en los Andes de Nariño. Encuentra experiencias, rutas y lugares para planear tu próxima escapada.',
  primaryAction: { label: 'Planear viaje', href: '#planear' },
  secondaryAction: { label: 'Explorar experiencias', href: '#experiencias' },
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
  title: 'Mapa',
  caption: 'Ruta sugerida · 2,4 km',
  href: '#mapa',
};

export const actions: ActionItem[] = [
  { label: 'Hoteles', description: 'Alojamientos cerca', icon: 'bed', href: '#hoteles' },
  {
    label: 'Restaurantes',
    description: 'Sabores locales',
    icon: 'utensils',
    href: '#restaurantes',
  },
];

export const savedPlaces: ActionItem = {
  label: 'Guardados',
  description: '3 lugares',
  icon: 'bookmark',
  href: '#guardados',
};

export const planTrip: Link & { description: string } = {
  label: 'Planear viaje',
  description: 'Itinerario a tu medida',
  href: '#planear',
};
