/**
 * Utilidades de noticias: categorías, orden y formato de fecha.
 */
import { news } from '@data/news';
import type { IconName } from '@lib/icons';
import type { NewsCategory, NewsItem } from '@/types';

export const NEWS_PAGE_SIZE = 6;

export const NEWS_CATEGORIES = [
  'Comunidad',
  'Cultura',
  'Deportes',
  'Obras',
  'Educación',
  'Salud',
  'Agro',
  'Medio ambiente',
] as const satisfies readonly NewsCategory[];

/** Icono por categoría (para la card). */
export const NEWS_CATEGORY_ICONS: Record<NewsCategory, IconName> = {
  Comunidad: 'home',
  Cultura: 'sparkles',
  Deportes: 'compass',
  Obras: 'landmark',
  Educación: 'newspaper',
  Salud: 'heart',
  Agro: 'sun',
  'Medio ambiente': 'trees',
};

/** Noticias de la más reciente a la más antigua (sin mutar el array original). */
export function getSortedNews(items: readonly NewsItem[] = news): NewsItem[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** '2026-11-20' → '20 de noviembre de 2026' (en UTC para evitar desfases de zona horaria). */
export function formatNewsDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

/** Noticia por slug. */
export function getNewsBySlug(
  slug: string,
  items: readonly NewsItem[] = news,
): NewsItem | undefined {
  return items.find((item) => item.slug === slug);
}

/** Noticias vecinas en orden cronológico: la siguiente más reciente y la anterior más antigua. */
export function getAdjacentNews(
  slug: string,
  items: readonly NewsItem[] = news,
): { newer: NewsItem | undefined; older: NewsItem | undefined } {
  const sorted = getSortedNews(items);
  const index = sorted.findIndex((item) => item.slug === slug);
  if (index === -1) return { newer: undefined, older: undefined };
  return { newer: sorted[index - 1], older: sorted[index + 1] };
}

/** Otras noticias: primero de la misma categoría, luego las más recientes. */
export function getRelatedNews(
  slug: string,
  limit = 3,
  items: readonly NewsItem[] = news,
): NewsItem[] {
  const current = getNewsBySlug(slug, items);
  const others = getSortedNews(items).filter((item) => item.slug !== slug);
  const same = others.filter((item) => item.category === current?.category);
  const rest = others.filter((item) => item.category !== current?.category);
  return [...same, ...rest].slice(0, limit);
}

/** URL del artículo. */
export const newsHref = (slug: string) => `/noticias/${slug}`;

/** Minutos de lectura estimados (≈200 palabras por minuto, mínimo 1). */
export function readingTime(paragraphs: readonly string[]): number {
  const words = paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
