/**
 * Controlador en cliente de "Experiencias destacadas".
 *
 * Con API key: pide a Google Places los lugares mejor valorados cerca de Samaniego y sustituye
 * la lista de respaldo (renderizada en el servidor) clonando las <template> del panel.
 * Sin key, sin resultados o con error: deja el respaldo intacto.
 *
 * Marcado esperado dentro de `root` ([data-experiences]):
 *   [data-experiences-list]                 <ul> a sustituir
 *   template[data-experience-template=ICON] una plantilla de ítem por icono (fallback: map-pin)
 *   [data-places-attribution]               atribución a Google Maps (oculta por defecto)
 * Dentro de cada plantilla: [data-field="link|title|category|rating|rating-value|rating-count|
 *   rating-label|review|review-text|review-author"].
 */
import { SAMANIEGO } from '@config/location';
import type { PlaceSummary } from '@/types';
import { loadPlacesLibrary, searchTopPlaces } from './google';

export interface ExperiencesDeps {
  apiKey: string | undefined;
  /** Inyectable para tests. Por defecto: Maps JS API + búsqueda de lugares. */
  loadPlaces?: (apiKey: string) => Promise<PlaceSummary[]>;
}

const defaultLoadPlaces = async (apiKey: string) =>
  searchTopPlaces(await loadPlacesLibrary(apiKey), { center: SAMANIEGO });

function field<T extends Element = HTMLElement>(scope: ParentNode, name: string): T | null {
  return scope.querySelector<T>(`[data-field="${name}"]`);
}

function setText(scope: ParentNode, name: string, value: string): void {
  const element = field(scope, name);
  if (element) element.textContent = value;
}

function renderPlace(root: HTMLElement, place: PlaceSummary): Element | null {
  const template =
    root.querySelector<HTMLTemplateElement>(`template[data-experience-template="${place.icon}"]`) ??
    root.querySelector<HTMLTemplateElement>('template[data-experience-template="map-pin"]');
  const item = (template?.content.cloneNode(true) as DocumentFragment | undefined)
    ?.firstElementChild;
  if (!item) return null;

  field<HTMLAnchorElement>(item, 'link')?.setAttribute('href', place.href);
  setText(item, 'title', place.name);
  setText(item, 'category', place.category);

  if (place.rating !== undefined && place.reviews !== undefined) {
    setText(item, 'rating-value', place.rating.toFixed(1));
    setText(item, 'rating-count', `(${place.reviews})`);
    setText(
      item,
      'rating-label',
      `Valoración ${place.rating.toFixed(1)} de 5, ${place.reviews} reseñas`,
    );
  } else {
    field(item, 'rating')?.remove();
  }

  if (place.review) {
    setText(item, 'review-text', `“${place.review.text}”`);
    setText(item, 'review-author', `— ${place.review.author}`);
  } else {
    field(item, 'review')?.remove();
  }
  return item;
}

export async function initExperiences(root: HTMLElement, deps: ExperiencesDeps): Promise<void> {
  const { apiKey, loadPlaces = defaultLoadPlaces } = deps;
  if (!apiKey) return;

  let places: PlaceSummary[];
  try {
    places = await loadPlaces(apiKey);
  } catch (error) {
    console.warn('[experiencias] Google Places no disponible, se muestra el respaldo.', error);
    return;
  }

  const items = places.map((place) => renderPlace(root, place)).filter((el): el is Element => !!el);
  const list = root.querySelector('[data-experiences-list]');
  if (!list || items.length === 0) return;

  list.replaceChildren(...items);
  const attribution = root.querySelector<HTMLElement>('[data-places-attribution]');
  if (attribution) attribution.hidden = false;
  const sampleNote = root.querySelector<HTMLElement>('[data-sample-note]');
  if (sampleNote) sampleNote.hidden = true;
}
