/**
 * Paginación genérica (independiente de Astro, reutilizable en cualquier listado).
 */

export interface Page<T> {
  data: T[];
  currentPage: number;
  lastPage: number;
  total: number;
  size: number;
}

/** Devuelve la porción `page` (1-indexada) de `items`, acotando páginas fuera de rango. */
export function paginate<T>(items: readonly T[], page: number, size: number): Page<T> {
  const lastPage = Math.max(1, Math.ceil(items.length / size));
  const currentPage = Math.min(Math.max(1, Math.trunc(page) || 1), lastPage);
  const start = (currentPage - 1) * size;
  return {
    data: items.slice(start, start + size),
    currentPage,
    lastPage,
    total: items.length,
    size,
  };
}

export type PageItem = number | 'ellipsis';

/**
 * Números de página a mostrar: primera, última y `siblings` alrededor de la actual,
 * con 'ellipsis' en los huecos (nunca para ocultar una sola página).
 */
export function getPageNumbers(current: number, total: number, siblings = 1): PageItem[] {
  if (total <= 5 + siblings * 2 - 2) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const start = Math.max(2, current - siblings);
  const end = Math.min(total - 1, current + siblings);
  const items: PageItem[] = [1];

  if (start === 3) items.push(2);
  else if (start > 3) items.push('ellipsis');

  for (let page = start; page <= end; page++) items.push(page);

  if (end === total - 2) items.push(total - 1);
  else if (end < total - 2) items.push('ellipsis');

  items.push(total);
  return items;
}

/** URL de una página: la 1 es la ruta base (`/noticias`), las demás `/noticias/2`… */
export function pageHref(baseUrl: string, page: number): string {
  const base = baseUrl.replace(/\/+$/, '') || '/';
  return page <= 1 ? base : `${base === '/' ? '' : base}/${page}`;
}
