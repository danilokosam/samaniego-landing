import { describe, expect, it, vi } from 'vitest';
import { getParentRoute, handleBackClick, shouldUseHistory } from '@lib/nav/back';

describe('getParentRoute', () => {
  it.each([
    ['/noticias/festival-de-bandas', { href: '/noticias', label: 'Noticias' }],
    ['/noticias/3', { href: '/noticias', label: 'Noticias' }],
    ['/noticias', { href: '/', label: 'Inicio' }],
    ['/noticias/', { href: '/', label: 'Inicio' }],
    ['/fiestas', { href: '/', label: 'Inicio' }],
    ['/mapa', { href: '/', label: 'Inicio' }],
  ])('%s → %o', (path, parent) => {
    expect(getParentRoute(path)).toEqual(parent);
  });

  it('el inicio no tiene ruta padre', () => {
    expect(getParentRoute('/')).toBeUndefined();
  });
});

describe('shouldUseHistory', () => {
  const origin = 'https://samaniego.co';

  it('usa el historial si se llegó desde otra página del sitio', () => {
    expect(shouldUseHistory(`${origin}/`, origin, 3)).toBe(true);
  });

  it('no lo usa si se llegó desde otro sitio, sin referrer o sin historial', () => {
    expect(shouldUseHistory('https://google.com/', origin, 3)).toBe(false);
    expect(shouldUseHistory('', origin, 3)).toBe(false);
    expect(shouldUseHistory(`${origin}/`, origin, 1)).toBe(false);
  });
});

describe('handleBackClick', () => {
  const origin = 'https://samaniego.co';
  const event = () => ({
    preventDefault: vi.fn(),
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    button: 0,
  });

  it('vuelve atrás en el historial cuando corresponde', () => {
    const e = event();
    const history = { back: vi.fn(), length: 4 };
    expect(handleBackClick(e, { history, referrer: `${origin}/noticias`, origin })).toBe(true);
    expect(e.preventDefault).toHaveBeenCalled();
    expect(history.back).toHaveBeenCalled();
  });

  it('si no, deja que el enlace lleve a la ruta padre', () => {
    const e = event();
    const history = { back: vi.fn(), length: 1 };
    expect(handleBackClick(e, { history, referrer: '', origin })).toBe(false);
    expect(e.preventDefault).not.toHaveBeenCalled();
    expect(history.back).not.toHaveBeenCalled();
  });

  it('respeta abrir en otra pestaña (Ctrl/Cmd + clic)', () => {
    const e = { ...event(), ctrlKey: true };
    const history = { back: vi.fn(), length: 4 };
    expect(handleBackClick(e, { history, referrer: `${origin}/`, origin })).toBe(false);
    expect(history.back).not.toHaveBeenCalled();
  });
});
