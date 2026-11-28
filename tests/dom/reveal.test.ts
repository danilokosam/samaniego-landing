import { afterEach, describe, expect, it, vi } from 'vitest';
import { Window } from 'happy-dom';
import { initReveal } from '@lib/animations/reveal';

type IOCallback = (entries: Array<{ isIntersecting: boolean; target: Element }>) => void;

function setupDom(html: string) {
  const window = new Window({ url: 'http://localhost/' });
  const document = window.document as unknown as Document;
  document.body.innerHTML = html;
  return document;
}

function fakeIO() {
  const observers: Array<{ cb: IOCallback; targets: Element[] }> = [];
  class FakeIO {
    targets: Element[] = [];
    constructor(public cb: IOCallback) {
      observers.push(this);
    }
    observe(el: Element) {
      this.targets.push(el);
    }
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('IntersectionObserver', FakeIO);
  return observers;
}

const now = (cb: () => void) => cb();

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('initReveal — animaciones de entrada sin GSAP', () => {
  it('las de carga se revelan al instante, sin esperar a ninguna librería', () => {
    fakeIO();
    const document = setupDom('<h1 data-animate="fade-up" data-animate-trigger="load">Hola</h1>');
    initReveal(document, { reducedMotion: false, schedule: now });
    expect(document.querySelector('h1')!.dataset.revealed).toBe('in');
  });

  it('las de scroll esperan a entrar en pantalla', () => {
    const io = fakeIO();
    const document = setupDom('<section data-animate="fade-up">Bloque</section>');
    const section = document.querySelector('section')!;
    initReveal(document, { reducedMotion: false, schedule: now });

    expect(section.dataset.revealed).toBeUndefined();
    io[0]!.cb([{ isIntersecting: true, target: section }]);
    expect(section.dataset.revealed).toBe('in');
  });

  it('aplica retraso, duración y cascada (stagger) con variables CSS', () => {
    fakeIO();
    const document = setupDom(
      '<ul data-animate="fade-up" data-animate-trigger="load" data-animate-delay="0.2" data-animate-duration="1" data-animate-stagger="0.1"><li>a</li><li>b</li><li>c</li></ul>',
    );
    initReveal(document, { reducedMotion: false, schedule: now });
    const ul = document.querySelector('ul')!;
    const delays = Array.from(ul.children).map((li) =>
      (li as HTMLElement).style.getPropertyValue('--reveal-delay'),
    );
    expect(delays).toEqual(['0.2s', '0.3s', '0.4s']);
    expect(ul.style.getPropertyValue('--reveal-duration')).toBe('1s');
  });

  it('al terminar limpia el estado para no interferir con los hover', () => {
    vi.useFakeTimers();
    fakeIO();
    const document = setupDom('<div data-animate="fade-in" data-animate-trigger="load">x</div>');
    initReveal(document, { reducedMotion: false, schedule: now });
    const el = document.querySelector('div')!;
    expect(el.dataset.revealed).toBe('in');
    vi.advanceTimersByTime(3000);
    expect(el.dataset.revealed).toBe('done');
  });

  it('con movimiento reducido no hace nada (el contenido ya es visible)', () => {
    const io = fakeIO();
    const document = setupDom('<div data-animate="fade-up">x</div>');
    initReveal(document, { reducedMotion: true, schedule: now });
    expect(io).toHaveLength(0);
    expect(document.querySelector('div')!.dataset.revealed).toBeUndefined();
  });
});
