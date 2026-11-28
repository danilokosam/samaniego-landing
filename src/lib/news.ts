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
