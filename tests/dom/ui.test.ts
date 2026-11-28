import { describe, expect, it } from 'vitest';
import Button from '@components/ui/Button.astro';
import GlassPanel from '@components/ui/GlassPanel.astro';
import Icon from '@components/ui/Icon.astro';
import IconButton from '@components/ui/IconButton.astro';
import Rating from '@components/ui/Rating.astro';
import { renderAstro } from '../utils/render';

describe('Button', () => {
  it('renderiza un enlace cuando recibe href', async () => {
    const { screen } = await renderAstro(Button, {
      props: { href: '/noticias' },
      slots: { default: 'Ver noticias' },
    });
    expect(screen.getByRole('link', { name: 'Ver noticias' })).toHaveAttribute('href', '/noticias');
  });

  it('renderiza un <button type="button"> sin href', async () => {
    const { screen } = await renderAstro(Button, { slots: { default: 'Enviar' } });
    expect(screen.getByRole('button', { name: 'Enviar' })).toHaveAttribute('type', 'button');
  });
});

describe('IconButton', () => {
  it('expone su label como nombre accesible', async () => {
    const { screen } = await renderAstro(IconButton, {
      props: { icon: 'menu', label: 'Abrir menú' },
    });
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument();
  });
});

describe('Icon', () => {
  it('es decorativo (aria-hidden) y sin relleno por defecto', async () => {
    const { document } = await renderAstro(Icon, { props: { name: 'star' } });
    const svg = document.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('fill', 'none');
  });
});

describe('Rating', () => {
  it('incluye un texto accesible con la valoración', async () => {
    const { screen } = await renderAstro(Rating, { props: { value: 4.8, count: 120 } });
    expect(screen.getByText('Valoración 4.8 de 5, 120 reseñas')).toBeInTheDocument();
  });
});

describe('GlassPanel', () => {
  it('es polimórfico y aplica la variante', async () => {
    const { document } = await renderAstro(GlassPanel, {
      props: { as: 'section', variant: 'strong' },
      slots: { default: 'Contenido' },
    });
    const section = document.querySelector('section');
    expect(section).toHaveClass('glass-strong');
    expect(section).toHaveTextContent('Contenido');
  });
});
