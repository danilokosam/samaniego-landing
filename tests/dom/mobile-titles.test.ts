import { describe, expect, it } from 'vitest';
import NewsCard from '@components/blocks/NewsCard.astro';
import FestivitiesPage from '@/pages/fiestas.astro';
import ArticlePage from '@/pages/noticias/[slug].astro';
import Home from '@/pages/index.astro';
import { festivities } from '@data/festivities';
import { getSortedNews } from '@lib/news';
import { renderAstro } from '../utils/render';

const cls = (el: Element | null) => (el?.getAttribute('class') ?? '').split(/\s+/);

describe('Responsive de títulos e iconos (móvil)', () => {
  it('/fiestas: icono y título se apilan en móvil y el icono no se deforma', async () => {
    const { document } = await renderAstro(FestivitiesPage);
    const title = document.getElementById(`${festivities[0]!.slug}-titulo`)!;
    const row = title.parentElement!;
    expect(cls(row)).toEqual(expect.arrayContaining(['flex-col', 'sm:flex-row']));
    expect(cls(row.querySelector('span'))).toContain('shrink-0');
    expect(title.getAttribute('class')).toMatch(/text-\[clamp\(1\.75rem/);
  });

  it('inicio: el título de las cards de fiestas es proporcionado y el icono no se encoge', async () => {
    const { document } = await renderAstro(Home);
    const card = document.querySelector('#fiestas article')!;
    expect(card.querySelector('h3')!.getAttribute('class')).toMatch(/text-\[clamp\(1\.375rem/);
    expect(cls(card.querySelector('span.text-accent'))).toContain('shrink-0');
  });

  it('las cards de noticias no deforman el icono y permiten saltar de línea', async () => {
    const news = getSortedNews()[0]!;
    const { document } = await renderAstro(NewsCard, { props: { ...news } });
    const header = document.querySelector('time')!.parentElement!;
    expect(cls(header)).toContain('flex-wrap');
    expect(cls(header.querySelector('p span'))).toContain('shrink-0');
  });

  it('los títulos largos de artículos usan una escala más contenida', async () => {
    const long = getSortedNews().find((n) => n.title.length > 40)!;
    const { document } = await renderAstro(ArticlePage, { props: { slug: long.slug } });
    const h1 = document.querySelector('h1')!;
    expect(h1.getAttribute('class')).toMatch(/text-\[clamp\(2rem,/);
    expect(cls(h1)).not.toContain('text-display');
  });
});
