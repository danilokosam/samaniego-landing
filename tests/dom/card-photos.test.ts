import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import NewsCard from '@components/blocks/NewsCard.astro';
import ArticlePage from '@/pages/noticias/[slug].astro';
import FestivitiesPage from '@/pages/fiestas.astro';
import Home from '@/pages/index.astro';
import { news } from '@data/news';
import { newsImages } from '@data/news-images';
import { festivities } from '@data/festivities';
import { getFestivityImage } from '@lib/festivities';
import { renderAstro } from '../utils/render';

const sample = news[3]!;

describe('Fotos de noticias (datos)', () => {
  it.each(news.map((n) => [n.slug] as const))('%s tiene foto con alt y crédito', (slug) => {
    const image = newsImages[slug];
    expect(image).toBeDefined();
    expect(image!.alt.length).toBeGreaterThan(10);
    expect(image!.credit.author.length).toBeGreaterThan(1);
    expect(image!.credit.license).toMatch(/^(CC BY(-SA)? \d\.\d|CC0|Dominio público)$/);
    expect(image!.credit.sourceUrl).toMatch(/^https:\/\//);
  });
});

describe('NewsCard con foto', () => {
  it('muestra la foto relacionada y su crédito', async () => {
    const { screen } = await renderAstro(NewsCard, { props: { ...sample } });
    const image = newsImages[sample.slug]!;
    expect(screen.getByRole('img', { name: image.alt }).tagName).toBe('IMG');
    expect(screen.getByText(`Foto: ${image.credit.author}`, { exact: false })).toBeInTheDocument();
  });
});

describe('Artículo con foto', () => {
  it('abre con la foto y el crédito enlazado a la fuente', async () => {
    const { screen } = await renderAstro(ArticlePage, { props: { slug: sample.slug } });
    const image = newsImages[sample.slug]!;
    const figure = screen.getByRole('figure');
    expect(within(figure).getByRole('img', { name: image.alt })).toBeInTheDocument();
    expect(within(figure).getByRole('link', { name: /fuente/i })).toHaveAttribute(
      'href',
      image.credit.sourceUrl,
    );
  });
});

describe('Fotos de fiestas', () => {
  it('cada fiesta tiene una foto de la galería', () => {
    for (const f of festivities) expect(getFestivityImage(f.slug)).toBeDefined();
  });

  it('las cards del inicio y las secciones de /fiestas muestran la foto', async () => {
    const home = await renderAstro(Home);
    const section = within(home.screen.getByRole('region', { name: 'Fiestas y tradiciones' }));
    const page = await renderAstro(FestivitiesPage);
    for (const f of festivities) {
      const alt = getFestivityImage(f.slug)!.alt;
      expect(section.getAllByRole('img', { name: alt }).length).toBeGreaterThan(0);
      expect(
        within(page.screen.getByRole('region', { name: f.name })).getByRole('img', { name: alt }),
      ).toBeInTheDocument();
    }
  });
});
