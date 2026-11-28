import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import FestivitiesPage from '@/pages/fiestas.astro';
import Home from '@/pages/index.astro';
import { festivities } from '@data/festivities';
import { renderAstro } from '../utils/render';

describe('datos de fiestas', () => {
  it('incluye el Concurso Departamental de Bandas y el Carnaval de Negros y Blancos', () => {
    const names = festivities.map((f) => f.name);
    expect(names.some((n) => /concurso departamental de bandas/i.test(n))).toBe(true);
    expect(names.some((n) => /negros y blancos/i.test(n))).toBe(true);
  });

  it.each(festivities.map((f) => [f.name, f] as const))(
    '%s está completa y con fuentes',
    (_, f) => {
      expect(f.slug).toMatch(/^[a-z0-9-]+$/);
      expect(f.period.length).toBeGreaterThan(3);
      expect(f.summary.length).toBeGreaterThan(40);
      expect(f.description.length).toBeGreaterThanOrEqual(2);
      expect(f.highlights.length).toBeGreaterThanOrEqual(3);
      expect(f.sources.length).toBeGreaterThanOrEqual(1);
      for (const source of f.sources) expect(source.href).toMatch(/^https:\/\//);
    },
  );
});

describe('/fiestas', () => {
  it('presenta las fiestas con su explicación', async () => {
    const { screen } = await renderAstro(FestivitiesPage);
    expect(screen.getByRole('heading', { level: 1, name: /fiestas/i })).toBeInTheDocument();
    for (const f of festivities) {
      const section = screen.getByRole('region', { name: f.name });
      expect(section).toHaveTextContent(f.period);
      for (const paragraph of f.description) expect(section).toHaveTextContent(paragraph);
      for (const item of f.highlights) expect(within(section).getByText(item)).toBeInTheDocument();
    }
  });

  it('cita las fuentes con enlaces externos', async () => {
    const { screen } = await renderAstro(FestivitiesPage);
    const source = festivities[0]!.sources[0]!;
    expect(screen.getByRole('link', { name: source.label })).toHaveAttribute('href', source.href);
  });

  it('marca Fiestas como activo en la navegación', async () => {
    const { screen } = await renderAstro(FestivitiesPage);
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }));
    expect(nav.getByRole('link', { name: 'Fiestas' })).toHaveAttribute('aria-current', 'true');
  });
});

describe('Inicio — fiestas y tradiciones', () => {
  it('muestra una sección con las fiestas que enlaza a /fiestas', async () => {
    const { screen } = await renderAstro(Home);
    const section = within(screen.getByRole('region', { name: 'Fiestas y tradiciones' }));
    for (const f of festivities) {
      expect(section.getByRole('heading', { level: 3, name: f.name })).toBeInTheDocument();
    }
    expect(section.getByRole('link', { name: /conoce las fiestas/i })).toHaveAttribute(
      'href',
      '/fiestas',
    );
  });
});
