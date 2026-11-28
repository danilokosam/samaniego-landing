import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const tokens = readFileSync('src/styles/tokens.css', 'utf-8');
const utilities = readFileSync('src/styles/utilities.css', 'utf-8');
const button = readFileSync('src/components/ui/Button.astro', 'utf-8');
const block = (name: string) => {
  const start = utilities.indexOf(`@utility ${name} {`);
  return utilities.slice(start, utilities.indexOf('\n}', start));
};

describe('Color de las acciones principales ("Cómo llegar", "Ver noticias"…)', () => {
  it('usa el azul crepúsculo de la paleta, no el coral', () => {
    expect(tokens).toMatch(/--color-cta:\s*#4f72a8/);
    expect(tokens).toMatch(/--color-cta-deep:\s*#34507e/);
    expect(block('liquid-glass-tint')).toMatch(/background-color:\s*rgb\(79 114 168 \/ 0\.7\)/);
    expect(block('bg-primary-gradient')).toMatch(/var\(--color-cta\).*var\(--color-cta-deep\)/s);
    expect(block('bg-primary-gradient')).not.toMatch(/e8836b/i);
  });

  it('el hover del botón primario sigue en azul', () => {
    expect(button).toContain("primary: 'liquid-glass-tint text-white hover:bg-cta/85'");
  });

  it('las sombras de las acciones son azules', () => {
    expect(tokens).toMatch(/--shadow-blue:\s*0 12px 30px rgb\(52 80 126/);
  });
});
