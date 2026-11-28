/**
 * Lugares para "Experiencias destacadas" mientras no se use la API de Google Places.
 *
 * Los lugares son reales (OpenStreetMap), pero ⚠️ LAS VALORACIONES Y RESEÑAS SON DE EJEMPLO
 * (`sample: true`): la interfaz lo indica con la nota "Valoraciones de ejemplo".
 * Con PUBLIC_GOOGLE_MAPS_API_KEY se sustituyen en cliente por datos reales de Google.
 * El panel ordena estos lugares con el mismo ranking (src/lib/places/ranking.ts).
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
    rating: 4.8,
    reviews: 156,
    review: {
      text: 'Una iglesia muy bonita y bien cuidada, ideal para visitar en familia después de recorrer el parque.',
      author: 'Visitante',
    },
    sample: true,
  },
  {
    id: 'parque-sol-andino',
    name: 'Parque Sol Andino',
    category: 'Parque',
    icon: 'trees',
    href: inGoogleMaps('Parque Sol Andino'),
    rating: 4.6,
    reviews: 98,
    review: {
      text: 'El corazón del pueblo: tranquilo, con buen ambiente por las tardes y cerca de todo.',
      author: 'Vecina del barrio',
    },
    sample: true,
  },
  {
    id: 'parque-los-fundadores',
    name: 'Parque Los Fundadores',
    category: 'Parque',
    icon: 'trees',
    href: inGoogleMaps('Parque Los Fundadores'),
    rating: 4.4,
    reviews: 71,
    review: {
      text: 'Buen lugar para descansar un rato y para que los niños jueguen al aire libre.',
      author: 'Turista',
    },
    sample: true,
  },
  {
    id: 'biblioteca-cocuyos',
    name: 'Biblioteca Pública Municipal Cocuyos',
    category: 'Biblioteca',
    icon: 'landmark',
    href: inGoogleMaps('Biblioteca Pública Municipal Cocuyos'),
    rating: 4.7,
    reviews: 23,
    review: {
      text: 'Espacio agradable para leer y estudiar, con atención muy amable.',
      author: 'Estudiante',
    },
    sample: true,
  },
  {
    id: 'estadio-la-victoria',
    name: 'Estadio Municipal La Victoria',
    category: 'Estadio',
    icon: 'compass',
    href: inGoogleMaps('Estadio Municipal La Victoria'),
    rating: 4.5,
    reviews: 64,
    review: {
      text: 'Los partidos del torneo local se viven con mucha emoción; buena vista desde la gradería.',
      author: 'Aficionado',
    },
    sample: true,
  },
];
