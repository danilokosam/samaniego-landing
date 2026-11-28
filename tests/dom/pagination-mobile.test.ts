import { describe, expect, it } from 'vitest';
import Pagination from '@components/ui/Pagination.astro';
import { renderAstro } from '../utils/render';

describe('Paginación en móvil', () => {
  it('muestra un resumen compacto en móvil y los números desde sm', async () => {
    const { screen, document } = await renderAstro(Pagination, {
      props: { currentPage: 2, lastPage: 4, baseUrl: '/noticias' },
    });
    const summary = screen.getByText('Página 2 de 4');
    expect(summary.closest('li')!.className).toMatch(/(^|\s)sm:hidden(\s|$)/);
    const numbers = Array.from(document.querySelectorAll('a[aria-label^="Página "]')).filter((a) =>
      /^Página \d+$/.test(a.getAttribute('aria-label')!),
    );
    expect(numbers.length).toBe(4);
    for (const link of numbers) expect(link.closest('li')!.className).toMatch(/hidden sm:block/);
  });

  it('la lista no se envuelve en varias líneas', async () => {
    const { document } = await renderAstro(Pagination, {
      props: { currentPage: 1, lastPage: 4, baseUrl: '/noticias' },
    });
    expect(document.querySelector('nav ul')!.className).toMatch(/flex-nowrap/);
  });
});
