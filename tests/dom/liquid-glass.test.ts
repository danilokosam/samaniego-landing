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

describe('Utilidades Liquid Glass (Tailwind v4 @utility)', () => {
  it.each(['liquid-glass', 'liquid-glass-light', 'liquid-glass-tint'])('define %s', (name) => {
    const rules = block(name);
    expect(rules).not.toBe('');
    expect(rules).toMatch(/backdrop-filter:\s*blur\(24px\)\s*saturate\(150%\)/);
    expect(rules).toMatch(/border:\s*1px solid rgb\(255 255 255 \/ 0\.25\)/);
    expect(rules).toMatch(/inset 0 1px 0 0 rgb\(255 255 255 \/ 0\.45\)/);
    expect(rules).toMatch(/0 8px 24px -4px rgb\(0 0 0 \/ 0\.2\)/);
  });

  it('usa white/15 sobre fondos oscuros y white/65 sobre claros', () => {
    expect(block('liquid-glass')).toMatch(/background-color:\s*rgb\(255 255 255 \/ 0\.15\)/);
    expect(block('liquid-glass-light')).toMatch(/background-color:\s*rgb\(255 255 255 \/ 0\.65\)/);
  });
});

describe('Button — Liquid Glass', () => {
  it('el CTA secundario es vidrio translúcido en píldora con feedback táctil', async () => {
    const cls = await classOf({ href: '/noticias', variant: 'glass' });
    for (const c of [
      'liquid-glass',
      'rounded-full',
      'font-medium',
      'tracking-tight',
      'transition-all',
      'duration-200',
      'ease-out',
      'hover:bg-white/25',
      'active:scale-[0.97]',
    ]) {
      expect(cls.split(/\s+/)).toContain(c);
    }
  });

  it('el CTA primario es vidrio tintado con el azul de marca', async () => {
    const cls = (await classOf({ href: '/noticias' })).split(/\s+/);
    expect(cls).toContain('liquid-glass-tint');
    expect(cls).toContain('rounded-full');
    expect(cls).toContain('active:scale-[0.97]');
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
