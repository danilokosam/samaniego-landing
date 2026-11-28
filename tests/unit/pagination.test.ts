import { describe, expect, it } from 'vitest';
import { getPageNumbers, pageHref, paginate } from '@lib/pagination';

describe('paginate', () => {
  const items = Array.from({ length: 20 }, (_, i) => i + 1);

  it('devuelve la porción de la página pedida', () => {
    const page = paginate(items, 2, 6);
    expect(page.data).toEqual([7, 8, 9, 10, 11, 12]);
    expect(page).toMatchObject({ currentPage: 2, lastPage: 4, total: 20, size: 6 });
  });

  it('la última página puede estar incompleta', () => {
    expect(paginate(items, 4, 6).data).toEqual([19, 20]);
  });

  it('acota páginas fuera de rango', () => {
    expect(paginate(items, 0, 6).currentPage).toBe(1);
    expect(paginate(items, 99, 6).currentPage).toBe(4);
  });

  it('con lista vacía hay una sola página vacía', () => {
    expect(paginate([], 1, 6)).toMatchObject({ data: [], currentPage: 1, lastPage: 1 });
  });
});

describe('getPageNumbers', () => {
  it('muestra todas las páginas cuando son pocas', () => {
    expect(getPageNumbers(1, 4)).toEqual([1, 2, 3, 4]);
  });

  it('usa elipsis en listas largas', () => {
    expect(getPageNumbers(1, 10)).toEqual([1, 2, 'ellipsis', 10]);
    expect(getPageNumbers(5, 10)).toEqual([1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]);
    expect(getPageNumbers(10, 10)).toEqual([1, 'ellipsis', 9, 10]);
  });

  it('no pone elipsis para ocultar una sola página', () => {
    expect(getPageNumbers(4, 10)).toEqual([1, 2, 3, 4, 5, 'ellipsis', 10]);
  });
});

describe('pageHref', () => {
  it('la página 1 es la ruta base y las demás añaden el número', () => {
    expect(pageHref('/noticias', 1)).toBe('/noticias');
    expect(pageHref('/noticias', 3)).toBe('/noticias/3');
    expect(pageHref('/noticias/', 2)).toBe('/noticias/2');
  });
});
