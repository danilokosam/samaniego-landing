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

let containerPromise: Promise<AstroContainer> | undefined;

function getContainer(): Promise<AstroContainer> {
  containerPromise ??= AstroContainer.create();
  return containerPromise;
}

/** Parsea HTML (fragmento o documento completo) en un Document de happy-dom. */
export function parseHTML(html: string): Document {
  const window = new Window({ url: 'http://localhost/' });
  const parser = new window.DOMParser();
  return parser.parseFromString(html, 'text/html') as unknown as Document;
}

export async function renderAstro(Component: AstroComponent, options: ContainerRenderOptions = {}) {
  const container = await getContainer();
  const html = await container.renderToString(Component, options);
  const document = parseHTML(html);
  return { html, document, screen: within(document.body) };
}
