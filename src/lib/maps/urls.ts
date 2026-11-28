/**
 * Constructores de URLs de Google Maps.
 *
 * - Embeds (iframes): con API key usan la Maps Embed API oficial (gratuita, sin límite de cargas);
 *   sin key, el embed público de maps.google.com para que el mapa funcione desde el primer día.
 * - Enlaces: "Maps URLs" oficiales (no requieren key) que abren Google Maps web o la app en el móvil.
 *   https://developers.google.com/maps/documentation/urls/get-started
 */
import type { GeoPoint, TravelMode } from '@/types';

const LANGUAGE = 'es';

const latLng = (point: GeoPoint) => `${point.lat},${point.lng}`;

function build(base: string, params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') search.set(key, String(value));
  }
  return `${base}?${search.toString()}`;
}

interface PlaceEmbedOptions {
  point: GeoPoint;
  zoom?: number;
  apiKey?: string;
}

/** Iframe centrado en un punto. */
export function placeEmbedUrl({ point, zoom = 15, apiKey }: PlaceEmbedOptions): string {
  if (apiKey) {
    return build('https://www.google.com/maps/embed/v1/place', {
      key: apiKey,
      q: latLng(point),
      zoom,
      language: LANGUAGE,
    });
  }
  return build('https://maps.google.com/maps', {
    q: latLng(point),
    z: zoom,
    hl: LANGUAGE,
    output: 'embed',
  });
}

interface DirectionsEmbedOptions {
  origin: GeoPoint;
  destination: GeoPoint;
  mode?: TravelMode;
  apiKey?: string;
}

/** Iframe con la ruta trazada entre dos puntos. */
export function directionsEmbedUrl({
  origin,
  destination,
  mode = 'driving',
  apiKey,
}: DirectionsEmbedOptions): string {
  if (apiKey) {
    return build('https://www.google.com/maps/embed/v1/directions', {
      key: apiKey,
      origin: latLng(origin),
      destination: latLng(destination),
      mode,
      language: LANGUAGE,
    });
  }
  return build('https://maps.google.com/maps', {
    saddr: latLng(origin),
    daddr: latLng(destination),
    dirflg: mode === 'walking' ? 'w' : 'd',
    hl: LANGUAGE,
    output: 'embed',
  });
}

interface NavigationOptions {
  origin?: GeoPoint;
  destination: GeoPoint;
  mode?: TravelMode;
}

/** Abre la navegación paso a paso en Google Maps. Sin origen, usa la ubicación del dispositivo. */
export function navigationUrl({
  origin,
  destination,
  mode = 'driving',
}: NavigationOptions): string {
  return build('https://www.google.com/maps/dir/', {
    api: 1,
    origin: origin ? latLng(origin) : undefined,
    destination: latLng(destination),
    travelmode: mode,
    dir_action: 'navigate',
  });
}

/** Búsqueda en Google Maps ("restaurantes en Samaniego, Nariño"). */
export function searchUrl(query: string): string {
  return build('https://www.google.com/maps/search/', { api: 1, query });
}

/** Abre Google Maps en un punto concreto. */
export function placeUrl(point: GeoPoint): string {
  return searchUrl(latLng(point));
}
