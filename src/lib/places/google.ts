/**
 * Integración con Google Places (Maps JavaScript API, librería `places`) en el navegador.
 *
 * Se consulta en vivo (no en build): las políticas de Google Maps Platform no permiten almacenar
 * valoraciones ni reseñas. Una sola búsqueda por carga de página para contener el coste.
 * https://developers.google.com/maps/documentation/javascript/place-search
 */
import type { GeoPoint, PlaceSummary } from '@/types';
import { mapGooglePlace, rankPlaces } from './ranking';

/** Subconjunto de `google.maps.places.Place` que usamos (facilita los dobles en tests). */
export interface GooglePlaceLike {
  id: string;
  displayName?: string | null;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsURI?: string | null;
  primaryType?: string | null;
  primaryTypeDisplayName?: string | null;
  reviews?: Array<{
    rating?: number | null;
    text?: string | null;
    authorAttribution?: { displayName?: string | null } | null;
  }> | null;
}

export interface PlacesLibraryLike {
  Place: {
    searchByText(request: Record<string, unknown>): Promise<{ places: GooglePlaceLike[] }>;
  };
}

export const PLACE_FIELDS = [
  'id',
  'displayName',
  'rating',
  'userRatingCount',
  'googleMapsURI',
  'primaryType',
  'primaryTypeDisplayName',
  'reviews',
];

interface SearchOptions {
  center: GeoPoint;
  query?: string;
  /** Radio de preferencia en metros. */
  radius?: number;
  limit?: number;
}

/** Busca lugares de interés cerca de `center` y devuelve el top por reseñas. */
export async function searchTopPlaces(
  library: PlacesLibraryLike,
  {
    center,
    query = 'lugares de interés en Samaniego, Nariño',
    radius = 6000,
    limit = 3,
  }: SearchOptions,
): Promise<PlaceSummary[]> {
  const { places } = await library.Place.searchByText({
    textQuery: query,
    fields: PLACE_FIELDS,
    locationBias: { center, radius },
    language: 'es',
    region: 'co',
    maxResultCount: 20,
  });

  const seen = new Set<string>();
  const summaries: PlaceSummary[] = [];
  for (const place of places ?? []) {
    if (seen.has(place.id)) continue;
    seen.add(place.id);
    const summary = mapGooglePlace(place);
    if (summary) summaries.push(summary);
  }
  return rankPlaces(summaries, { limit });
}

type MapsWindow = Window &
  typeof globalThis & {
    google?: { maps?: { importLibrary?: (name: string) => Promise<unknown> } };
    [callback: string]: unknown;
  };

/** Carga la Maps JavaScript API (una vez) y devuelve la librería `places`. */
export function loadPlacesLibrary(
  apiKey: string,
  win: Window & typeof globalThis = window,
): Promise<PlacesLibraryLike> {
  const w = win as MapsWindow;
  const importLibrary = () =>
    w.google!.maps!.importLibrary!('places') as Promise<PlacesLibraryLike>;

  if (w.google?.maps?.importLibrary) return importLibrary();

  return new Promise((resolve, reject) => {
    const callback = `__samaniegoMapsReady_${Math.random().toString(36).slice(2)}`;
    w[callback] = () => {
      delete w[callback];
      importLibrary().then(resolve, reject);
    };

    const params = new URLSearchParams({
      key: apiKey,
      v: 'weekly',
      loading: 'async',
      libraries: 'places',
      language: 'es',
      region: 'CO',
      callback,
    });
    const script = w.document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
    script.async = true;
    script.onerror = () => reject(new Error('No se pudo cargar Google Maps JavaScript API'));
    w.document.head.append(script);
  });
}
