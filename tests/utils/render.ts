/**
 * Utilidades de testing de DOM para componentes Astro.
 *
 *   const { screen } = await renderAstro(Button, { props: { href: '/x' }, slots: { default: 'Ir' } });
 *   expect(screen.getByRole('link', { name: 'Ir' })).toHaveAttribute('href', '/x');
 *
 * Renderiza con la Container API de Astro (HTML real de servidor) y lo parsea en un documento
 * de happy-dom, sobre el que se usan las consultas de Testing Library (`within`).
 */
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { within } from '@testing-library/dom';
import { Window } from 'happy-dom';

type ContainerRenderOptions = Parameters<AstroContainer['renderToString']>[1];
type AstroComponent = Parameters<AstroContainer['renderToString']>[0];

/** Sin cargar ni ejecutar scripts/CSS externos: el HTML se prueba de forma aislada. */
const WINDOW_SETTINGS = {
  disableJavaScriptFileLoading: true,
  disableJavaScriptEvaluation: true,
  disableCSSFileLoading: true,
};

let containerPromise: Promise<AstroContainer> | undefined;

function getContainer(): Promise<AstroContainer> {
  containerPromise ??= AstroContainer.create();
  return containerPromise;
}

/** Parsea HTML (fragmento o documento completo) en un Document de happy-dom. */
export function parseHTML(html: string): Document {
  const window = new Window({ url: 'http://localhost/', settings: WINDOW_SETTINGS });
  const parser = new window.DOMParser();
  return parser.parseFromString(html, 'text/html') as unknown as Document;
}

export async function renderAstro(Component: AstroComponent, options: ContainerRenderOptions = {}) {
  const container = await getContainer();
  const html = await container.renderToString(Component, options);
  const document = parseHTML(html);
  return { html, document, screen: within(document.body) };
}

/**
 * Renderiza un componente y lo monta en una Window de happy-dom "viva" (con defaultView),
 * para probar scripts de cliente con user-event sin cambiar el entorno de Vitest
 * (en entorno happy-dom, Vitest compila .astro para el navegador y la Container API no puede renderizar).
 *
 *   const { document, screen, user } = await mountAstro(MapPage);
 */
export async function mountAstro(Component: AstroComponent, options: ContainerRenderOptions = {}) {
  const container = await getContainer();
  const html = await container.renderToString(Component, options);
  const window = new Window({ url: 'http://localhost/', settings: WINDOW_SETTINGS });
  const document = window.document as unknown as Document;
  document.body.innerHTML = parseHTML(html).body.innerHTML;
  const { default: userEvent } = await import('@testing-library/user-event');
  const user = userEvent.setup({ document });
  return { window, document, screen: within(document.body), user };
}
