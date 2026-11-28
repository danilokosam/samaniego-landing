import { beforeAll, describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import Home from '@/pages/index.astro';
import { getSortedNews } from '@lib/news';
import { newsImages } from '@data/news-images';
import { renderAstro } from '../utils/render';

type Rendered = Awaited<ReturnType<typeof renderAstro>>;
let screen: Rendered['screen'];
let document: Document;
const latest = getSortedNews()[0]!;

beforeAll(async () => {
  ({ screen, document } = await renderAstro(Home));
});

describe('Inicio — secciones editoriales', () => {
  it('02 · noticia destacada en sección clara con foto grande', () => {
    const region = screen.getByRole('region', { name: 'Noticia destacada' });
    expect(region.className).toMatch(/bg-paper/);
    const section = within(region);
    expect(section.getByRole('heading', { level: 2, name: latest.title })).toBeInTheDocument();
    expect(section.getByRole('link', { name: /leer noticia/i })).toHaveAttribute(
      'href',
      `/noticias/${latest.slug}`,
    );
    expect(section.getByRole('img', { name: newsImages[latest.slug]!.alt })).toBeInTheDocument();
    expect(section.getByText('02')).toBeInTheDocument();
  });

  it('04 · "Vive Samaniego" reúne experiencias, clima, mapa y acciones', () => {
    const section = within(screen.getByRole('region', { name: 'Vive Samaniego' }));
    expect(section.getByRole('region', { name: 'Experiencias destacadas' })).toBeInTheDocument();
    expect(section.getByRole('region', { name: 'Clima ahora' })).toBeInTheDocument();
    expect(section.getByRole('region', { name: 'Mapa de Samaniego' })).toBeInTheDocument();
    expect(section.getByRole('navigation', { name: 'Acciones rápidas' })).toBeInTheDocument();
  });

  it('el orden es: hero → destacada → últimas noticias → fiestas → vive Samaniego', () => {
    const ids = ['[data-hero]', '#destacada', '#noticias', '#fiestas', '#vive-samaniego'];
    const nodes = ids.map((sel) => document.querySelector(sel)!);
    for (const node of nodes) expect(node).not.toBeNull();
    for (let i = 1; i < nodes.length; i++) {
      expect(nodes[i - 1]!.compareDocumentPosition(nodes[i]!) & 4).toBeTruthy();
    }
  });
});
