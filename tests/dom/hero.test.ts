import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import Home from '@/pages/index.astro';
import { renderAstro } from '../utils/render';

describe('Hero del inicio (estilo editorial a pantalla completa)', () => {
  it('ocupa todo el ancho, sin marco, con la cabecera encima', async () => {
    const { document } = await renderAstro(Home);
    const hero = document.querySelector('[data-hero]')!;
    expect(hero).not.toBeNull();
    expect(hero.className).toMatch(/min-h-\[100svh\]/);
    expect(hero.className).not.toMatch(/rounded/);
    expect(document.querySelector('[data-sticky-root]')!.className).toMatch(/absolute/);
  });

  it('presenta el municipio con eyebrow, titular y acciones', async () => {
    const { screen, document } = await renderAstro(Home);
    const hero = within(document.querySelector('[data-hero]') as HTMLElement);
    expect(hero.getByRole('heading', { level: 1, name: 'Samaniego' })).toBeInTheDocument();
    expect(hero.getByText(/portal del municipio/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver noticias/i })).toHaveAttribute(
      'href',
      '/noticias',
    );
  });

  it('muestra el índice de secciones y el lema del pueblo', async () => {
    const { document } = await renderAstro(Home);
    const hero = within(document.querySelector('[data-hero]') as HTMLElement);
    expect(hero.getByText('01 / 04')).toBeInTheDocument();
    expect(hero.getByText(/ciudad paisaje y musical de nariño/i)).toBeInTheDocument();
  });
});
