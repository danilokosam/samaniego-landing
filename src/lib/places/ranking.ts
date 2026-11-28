/**
 * Ranking de lugares por reseñas y selección de la mejor reseña positiva.
 * Lógica pura: no depende de Google ni del navegador.
 */
import { searchUrl } from '@lib/maps/urls';
import type { IconName } from '@lib/icons';
import type { PlaceSummary } from '@/types';
import type { GooglePlaceLike } from './google';

export interface RankOptions {
  /** Nota mínima para considerar un lugar (por defecto 4.0). */
  minRating?: number;
  /** Mínimo de reseñas (por defecto 5). */
  minReviews?: number;
  limit?: number;
  /** Peso del "prior" bayesiano en número de reseñas (por defecto 20). */
  weight?: number;
  /** Nota de un lugar "promedio" hacia la que se acercan los que tienen pocas reseñas. */
  prior?: number;
}

/**
 * Media bayesiana: (v / (v + m)) · R + (m / (v + m)) · C
 * Evita que un 5.0 con 3 reseñas supere a un 4.7 con 300.
 */
export function rankPlaces(
  places: readonly PlaceSummary[],
  { minRating = 4, minReviews = 5, limit = 3, weight = 20, prior = 4 }: RankOptions = {},
): PlaceSummary[] {
  const score = ({ rating = 0, reviews = 0 }: PlaceSummary) =>
    (reviews / (reviews + weight)) * rating + (weight / (reviews + weight)) * prior;

  return places
    .filter(
      (p) =>
        p.rating !== undefined &&
        p.reviews !== undefined &&
        p.rating >= minRating &&
        p.reviews >= minReviews,
    )
    .sort((a, b) => score(b) - score(a) || (b.reviews ?? 0) - (a.reviews ?? 0))
    .slice(0, limit);
}

interface RawReview {
  rating?: number | null;
  text?: string | null;
  author?: string | null;
}

/** Acorta en un límite de palabra y añade "…". */
function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:—-]+$/, '')}…`;
}

/** La reseña positiva (≥ 4) mejor valorada y más informativa, acortada para la card. */
export function bestReview(
  reviews: readonly RawReview[] | undefined | null,
  maxLength = 120,
): PlaceSummary['review'] {
  const best = (reviews ?? [])
    .filter((r) => (r.rating ?? 0) >= 4 && r.text?.trim())
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || b.text!.length - a.text!.length)[0];
  if (!best) return undefined;
  return {
    text: truncate(best.text!.trim().replace(/\s+/g, ' '), maxLength),
    author: best.author?.trim() || 'Usuario de Google',
  };
}

const ICON_BY_TYPE: [RegExp, IconName][] = [
  [/church|place_of_worship|mosque|synagogue|hindu_temple/, 'landmark'],
  [/museum|library|historical|monument|city_hall|cultural/, 'landmark'],
  [/park|garden|hiking|natural|nature|campground/, 'trees'],
  [/restaurant|cafe|coffee|bakery|food|bar|meal/, 'utensils'],
  [/tourist_attraction|scenic|observation|viewpoint/, 'camera'],
  [/stadium|sports|athletic|gym/, 'compass'],
];

function iconForType(type: string | null | undefined): IconName {
  if (!type) return 'map-pin';
  return ICON_BY_TYPE.find(([pattern]) => pattern.test(type))?.[1] ?? 'map-pin';
}

/** Place de Google (Maps JS / Places API New) → PlaceSummary. Sin nombre se descarta. */
export function mapGooglePlace(place: GooglePlaceLike): PlaceSummary | undefined {
  const name = place.displayName?.trim();
  if (!name) return undefined;

  const summary: PlaceSummary = {
    id: place.id,
    name,
    category: place.primaryTypeDisplayName?.trim() || 'Lugar',
    icon: iconForType(place.primaryType),
    href: place.googleMapsURI || searchUrl(`${name}, Samaniego, Nariño`),
  };
  if (typeof place.rating === 'number') summary.rating = place.rating;
  if (typeof place.userRatingCount === 'number') summary.reviews = place.userRatingCount;

  const review = bestReview(
    place.reviews?.map((r) => ({
      rating: r.rating,
      text: typeof r.text === 'string' ? r.text : undefined,
      author: r.authorAttribution?.displayName,
    })),
  );
  if (review) summary.review = review;
  return summary;
}
