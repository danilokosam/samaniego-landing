import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import Button from '@components/ui/Button.astro';
import { renderAstro } from '../utils/render';

const css = readFileSync('src/styles/utilities.css', 'utf-8');
const block = (name: string) => {
  const start = css.indexOf(`@utility ${name} {`);
  return start === -1 ? '' : css.slice(start, css.indexOf('\n}', start));
};
const classOf = async (props: Record<string, unknown>) => {
  const { document } = await renderAstro(Button, { props, slots: { default: 'Ver noticias' } });
  return document.querySelector('a, button')!.className;
};

describe('Botones planos (sin vidrio con reflejos)', () => {
  it('ya no existen las utilidades Liquid Glass', () => {
    expect(block('liquid-glass')).toBe('');
    expect(block('liquid-glass-light')).toBe('');
  });
});

describe('Button', () => {
  it('el secundario (Ver todas las noticias, Conoce las fiestas) es plano: fondo sutil y borde fino', async () => {
    const cls = (await classOf({ href: '/noticias', variant: 'glass' })).split(/\s+/);
    for (const c of [
      'rounded-button',
      'border',
      'border-white/20',
      'bg-white/6',
      'hover:bg-white/12',
      'active:scale-[0.97]',
    ]) {
      expect(cls).toContain(c);
    }
    expect(cls.join(' ')).not.toMatch(/liquid-glass|backdrop-blur|gradient/);
  });

  it('ningún botón es una píldora (rounded-full)', async () => {
    for (const variant of ['primary', 'glass', 'ghost', 'outline', 'outline-dark']) {
      const cls = (await classOf({ href: '/', variant })).split(/\s+/);
      expect(cls, variant).toContain('rounded-button');
      expect(cls, variant).not.toContain('rounded-full');
    }
  });

  it('respeta las clases y atributos extra', async () => {
    const { document } = await renderAstro(Button, {
      props: { class: 'ml-auto', 'data-directions-locate': true, type: 'submit' },
      slots: { default: 'Enviar' },
    });
    const button = document.querySelector('button')!;
    expect(button).toHaveClass('ml-auto');
    expect(button).toHaveAttribute('data-directions-locate');
    expect(button).toHaveAttribute('type', 'submit');
  });

  it('alinea los iconos con ajuste óptico', async () => {
    const { document } = await renderAstro(Button, {
      props: { href: '/' },
      slots: { default: 'Ir', 'icon-end': '<svg data-icon></svg>' },
    });
    const wrapper = document.querySelector('[data-icon]')!.parentElement!;
    expect(wrapper.className).toMatch(/-me-0\.5/);
    expect(wrapper.className).toMatch(/shrink-0/);
  });
});
