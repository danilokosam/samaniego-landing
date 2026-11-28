/**
 * Carrusel 3D tipo "coverflow": avance automático, pausa al hacer clic sobre la imagen,
 * arrastre (ratón/táctil), flechas, puntos y teclado. Circular.
 *
 * Marcado (src/components/blocks/Carousel.astro):
 *   [data-carousel] > [data-carousel-stage] > [data-slide] (> [data-slide-media])
 *   [data-carousel-prev] · [data-carousel-next] · [data-carousel-toggle] · [data-carousel-dot]
 * Cada slide recibe data-pos = -2 | -1 | 0 | 1 | 2 | hidden (el CSS hace la perspectiva).
 */

export type SlidePosition = '-2' | '-1' | '0' | '1' | '2' | 'hidden';

/** Distancia circular más corta de `index` al activo (negativa = a la izquierda). */
export function relativeOffset(index: number, active: number, total: number): number {
  let offset = (index - active) % total;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export function positionFor(offset: number): SlidePosition {
  return Math.abs(offset) <= 2 ? (String(offset) as SlidePosition) : 'hidden';
}

/** Distancia mínima (px) para considerar un arrastre y no un clic. */
export const SWIPE_THRESHOLD = 50;

/** -1 anterior · 1 siguiente · 0 nada. */
export function swipeDirection(deltaX: number, threshold = SWIPE_THRESHOLD): -1 | 0 | 1 {
  if (Math.abs(deltaX) < threshold) return 0;
  return deltaX < 0 ? 1 : -1;
}

export interface CarouselOptions {
  /** ms entre imágenes (por defecto 5000). */
  interval?: number;
  /** Con movimiento reducido no hay avance automático. */
  reducedMotion?: boolean;
}

export interface CarouselController {
  readonly active: number;
  readonly paused: boolean;
  goTo(index: number): void;
  next(): void;
  prev(): void;
  pause(): void;
  play(): void;
  /** Visible en pantalla o no: fuera de pantalla (o con la pestaña oculta) el autoplay se detiene. */
  setVisible(visible: boolean): void;
  destroy(): void;
}

export function initCarousel(root: HTMLElement, options: CarouselOptions = {}): CarouselController {
  const win = root.ownerDocument.defaultView ?? window;
  const interval = options.interval ?? 5000;
  const reducedMotion =
    options.reducedMotion ?? win.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  const stage = root.querySelector<HTMLElement>('[data-carousel-stage]')!;
  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-carousel-dot]'));
  const toggle = root.querySelector<HTMLButtonElement>('[data-carousel-toggle]');
  const total = slides.length;

  let active = 0;
  let paused = reducedMotion;
  let timer: ReturnType<typeof setInterval> | undefined;
  /** El autoplay solo corre si el carrusel está en pantalla y la pestaña visible. */
  let inView = true;
  let pageVisible = true;

  function render(): void {
    slides.forEach((slide, index) => {
      const offset = relativeOffset(index, active, total);
      const pos = positionFor(offset);
      slide.dataset.pos = pos;
      // Precarga la activa y sus vecinas (±2) para que no aparezcan vacías al rotar.
      const img = slide.querySelector('img');
      if (img && Math.abs(offset) <= 2) img.loading = 'eager';
      const isActive = pos === '0';
      slide.toggleAttribute('inert', !isActive);
      if (isActive) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((dot, index) => {
      if (index === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (toggle) {
      toggle.setAttribute('aria-label', paused ? 'Reanudar' : 'Pausar');
      toggle.dataset.state = paused ? 'paused' : 'playing';
    }
    root.dataset.state = paused ? 'paused' : 'playing';
  }

  function restartTimer(): void {
    if (timer) globalThis.clearInterval(timer);
    const running = !paused && inView && pageVisible;
    timer = running ? globalThis.setInterval(() => goTo(active + 1), interval) : undefined;
  }

  function goTo(index: number): void {
    active = ((index % total) + total) % total;
    render();
  }

  const controller: CarouselController = {
    get active() {
      return active;
    },
    get paused() {
      return paused;
    },
    goTo(index) {
      goTo(index);
      restartTimer();
    },
    next() {
      controller.goTo(active + 1);
    },
    prev() {
      controller.goTo(active - 1);
    },
    pause() {
      paused = true;
      restartTimer();
      render();
    },
    play() {
      paused = false;
      restartTimer();
      render();
    },
    setVisible(visible) {
      if (inView === visible) return;
      inView = visible;
      restartTimer();
    },
    destroy() {
      if (timer) globalThis.clearInterval(timer);
      observer?.disconnect();
      root.ownerDocument.removeEventListener('visibilitychange', onPageVisibility);
    },
  };

  /* ── Pausa automática fuera de pantalla (evita trabajo y lag mientras no se ve) ── */
  const observer =
    'IntersectionObserver' in win
      ? new win.IntersectionObserver((entries) => {
          const entry = entries[entries.length - 1];
          if (entry) controller.setVisible(entry.isIntersecting);
        })
      : undefined;
  observer?.observe(root);

  function onPageVisibility(): void {
    pageVisible = root.ownerDocument.visibilityState !== 'hidden';
    restartTimer();
  }
  root.ownerDocument.addEventListener('visibilitychange', onPageVisibility);

  /* ── Controles ─────────────────────────────────────────────────── */
  root.querySelector('[data-carousel-prev]')?.addEventListener('click', () => controller.prev());
  root.querySelector('[data-carousel-next]')?.addEventListener('click', () => controller.next());
  toggle?.addEventListener('click', () => (paused ? controller.play() : controller.pause()));
  dots.forEach((dot, index) => dot.addEventListener('click', () => controller.goTo(index)));

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') controller.next();
    else if (event.key === 'ArrowLeft') controller.prev();
  });

  /* ── Clic sobre la imagen activa: pausa / reanuda. Clic en una lateral: ir a ella ── */
  slides.forEach((slide, index) => {
    slide.querySelector('[data-slide-media]')?.addEventListener('click', () => {
      if (dragged) return;
      if (index === active) {
        if (paused) controller.play();
        else controller.pause();
      } else {
        controller.goTo(index);
      }
    });
  });

  /* ── Arrastre (pointer events: ratón y táctil) ─────────────────── */
  let startX: number | undefined;
  let dragged = false;

  stage.addEventListener('pointerdown', (event) => {
    startX = event.clientX;
    dragged = false;
  });
  stage.addEventListener('pointermove', (event) => {
    if (startX === undefined) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 8) {
      dragged = true;
      stage.dataset.dragging = '';
    }
    stage.style.setProperty('--drag', `${delta}px`);
  });
  const endDrag = (event: PointerEvent) => {
    if (startX === undefined) return;
    const direction = swipeDirection(event.clientX - startX);
    startX = undefined;
    stage.style.setProperty('--drag', '0px');
    delete stage.dataset.dragging;
    if (direction !== 0) controller.goTo(active + direction);
    // Evita que el clic que sigue al arrastre pause el carrusel.
    globalThis.setTimeout(() => (dragged = false), 0);
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('pointerleave', endDrag);

  render();
  restartTimer();
  return controller;
}
