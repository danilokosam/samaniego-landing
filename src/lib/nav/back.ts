/**
 * Flecha "Volver" de las subrutas.
 * - Si el usuario llegó desde otra página del sitio, vuelve exactamente adonde estaba (history.back()).
 * - Si entró directamente (enlace externo, marcador…), el enlace lleva a la sección padre.
 */
import type { Link } from '@/types';

const SECTION_LABELS: Record<string, string> = {
  noticias: 'Noticias',
  fiestas: 'Fiestas',
  mapa: 'Mapa',
};

/** Ruta padre de una URL interna: /noticias/x → /noticias · /noticias → / · / → undefined. */
export function getParentRoute(pathname: string): Link | undefined {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return undefined;
  if (segments.length === 1) return { href: '/', label: 'Inicio' };
  const section = segments[0]!;
  return { href: `/${section}`, label: SECTION_LABELS[section] ?? section };
}

/** ¿Se puede volver con el historial sin salir del sitio? */
export function shouldUseHistory(referrer: string, origin: string, historyLength: number): boolean {
  if (!referrer || historyLength <= 1) return false;
  try {
    return new URL(referrer).origin === origin;
  } catch {
    return false;
  }
}

interface BackClickEvent {
  preventDefault(): void;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  button: number;
}

export interface BackDeps {
  history: Pick<History, 'back' | 'length'>;
  referrer: string;
  origin: string;
}

/** Gestiona el clic: devuelve true si navegó con el historial. */
export function handleBackClick(event: BackClickEvent, deps: BackDeps): boolean {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return false;
  if (!shouldUseHistory(deps.referrer, deps.origin, deps.history.length)) return false;
  event.preventDefault();
  deps.history.back();
  return true;
}

/** Activa todos los enlaces [data-back-link] de la página. */
export function initBackLinks(root: ParentNode = document): void {
  for (const link of root.querySelectorAll<HTMLAnchorElement>('[data-back-link]')) {
    link.addEventListener('click', (event) =>
      handleBackClick(event, {
        history: window.history,
        referrer: document.referrer,
        origin: window.location.origin,
      }),
    );
  }
}
