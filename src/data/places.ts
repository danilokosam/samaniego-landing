/**
 * Lugares de respaldo para "Experiencias destacadas".
 *
 * Se muestran cuando no hay API key de Google o si Google Places falla.
 * Son lugares reales del casco urbano (OpenStreetMap) y NO llevan valoraciones:
 * las notas y reseñas solo se muestran cuando vienen de Google en vivo.
 */
import { searchUrl } from '@lib/maps/urls';
import type { PlaceSummary } from '@/types';

const inGoogleMaps = (name: string) => searchUrl(`${name}, Samaniego, Nariño`);

export const fallbackPlaces: PlaceSummary[] = [
  {
    id: 'parroquia-san-nicolas-de-bari',
    name: 'Parroquia San Nicolás de Bari',
    category: 'Iglesia',
    icon: 'landmark',
    href: inGoogleMaps('Parroquia San Nicolás de Bari'),
  },
  {
    id: 'parque-sol-andino',
    name: 'Parque Sol Andino',
    category: 'Parque',
    icon: 'trees',
    href: inGoogleMaps('Parque Sol Andino'),
  },
  {
    id: 'parque-los-fundadores',
    name: 'Parque Los Fundadores',
    category: 'Parque',
    icon: 'trees',
    href: inGoogleMaps('Parque Los Fundadores'),
  },
  {
    id: 'biblioteca-cocuyos',
    name: 'Biblioteca Pública Municipal Cocuyos',
    category: 'Biblioteca',
    icon: 'landmark',
    href: inGoogleMaps('Biblioteca Pública Municipal Cocuyos'),
  },
  {
    id: 'estadio-la-victoria',
    name: 'Estadio Municipal La Victoria',
    category: 'Estadio',
    icon: 'compass',
    href: inGoogleMaps('Estadio Municipal La Victoria'),
  },
];
