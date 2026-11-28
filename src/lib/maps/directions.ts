/**
 * Controlador en cliente de "Cómo llegar" (/mapa).
 *
 * Marcado esperado dentro de `root` ([data-directions]):
 *   [data-directions-map]          <iframe> del mapa
 *   [data-directions-destination]  <select> de destinos (ids de src/config/location.ts)
 *   [data-directions-mode]         radios driving / walking
 *   [data-directions-locate]       botón "Usar mi ubicación"
 *   [data-directions-status]       región role="status" para mensajes
 *   [data-directions-navigate]     enlace "Iniciar navegación" (oculto hasta tener ubicación)
 *   [data-directions-open]         enlace "Abrir en Google Maps"
 *   data-maps-key (opcional)       API key pública para la Embed API
 *
 * Las dependencias del navegador se inyectan para poder probarlo (tests/dom/directions.test.ts).
 */
import { destinations } from '@config/location';
import { GeolocationFailure, geolocationErrorMessage, getCurrentPosition } from '@lib/geolocation';
import type { GeoPoint, TravelMode } from '@/types';
import { directionsEmbedUrl, navigationUrl, placeEmbedUrl, placeUrl } from './urls';

export interface DirectionsDeps {
  geolocation: Geolocation | undefined;
  apiKey?: string;
}

function required<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`[directions] falta ${selector}`);
  return element;
}

export function initDirections(root: HTMLElement, deps: DirectionsDeps): void {
  const iframe = required<HTMLIFrameElement>(root, '[data-directions-map]');
  const select = required<HTMLSelectElement>(root, '[data-directions-destination]');
  const locate = required<HTMLButtonElement>(root, '[data-directions-locate]');
  const status = required<HTMLElement>(root, '[data-directions-status]');
  const navigate = required<HTMLAnchorElement>(root, '[data-directions-navigate]');
  const open = required<HTMLAnchorElement>(root, '[data-directions-open]');
  const modes = Array.from(root.querySelectorAll<HTMLInputElement>('[data-directions-mode]'));
  const apiKey = deps.apiKey ?? (root.dataset.mapsKey || undefined);

  let origin: GeoPoint | undefined;

  const destination = () => destinations.find((d) => d.id === select.value) ?? destinations[0]!;
  const mode = (): TravelMode =>
    (modes.find((input) => input.checked)?.value as TravelMode | undefined) ?? 'driving';

  const announceRoute = () => {
    status.textContent = `Ruta desde tu ubicación hasta ${destination().name}.`;
  };

  function render(): void {
    const dest = destination();
    open.href = placeUrl(dest);
    if (origin) {
      iframe.src = directionsEmbedUrl({ origin, destination: dest, mode: mode(), apiKey });
      navigate.href = navigationUrl({ origin, destination: dest, mode: mode() });
      navigate.hidden = false;
    } else {
      iframe.src = placeEmbedUrl({ point: dest, zoom: 17, apiKey });
    }
  }

  locate.addEventListener('click', async () => {
    locate.disabled = true;
    locate.setAttribute('aria-busy', 'true');
    status.textContent = 'Obteniendo tu ubicación…';
    try {
      const position = await getCurrentPosition(deps.geolocation);
      origin = { lat: position.lat, lng: position.lng };
      render();
      announceRoute();
    } catch (error) {
      status.textContent =
        error instanceof GeolocationFailure
          ? error.message
          : geolocationErrorMessage('unavailable');
    } finally {
      locate.disabled = false;
      locate.removeAttribute('aria-busy');
    }
  });

  select.addEventListener('change', () => {
    render();
    if (origin) announceRoute();
  });

  for (const input of modes) input.addEventListener('change', render);
}
