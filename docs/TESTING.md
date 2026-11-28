# Testing

**Vitest** + **Astro Container API** + **happy-dom** + **Testing Library**.
Flujo de trabajo: **TDD** — primero el test (rojo), luego la implementación (verde), luego refactor.

```bash
bun run test         # una pasada (también se ejecuta dentro de `bun run build`)
bun run test:watch   # modo observación
```

> Vitest se ejecuta con Node (el binario lo lanza `bun run`): sus workers no son compatibles con el runtime
> de Bun en Windows. Astro sigue corriendo sobre Bun en dev/build.

## Estructura

```
tests/
├── setup.ts          # matchers de jest-dom
├── utils/render.ts   # renderAstro() y parseHTML()
├── unit/             # lógica pura: paginación, URLs de mapas, ranking de lugares…
└── dom/              # componentes y páginas renderizados y consultados como un usuario
```

## Tests de componentes / páginas (DOM)

`renderAstro` renderiza el componente con la Container API (el mismo HTML que produce el build),
lo parsea en happy-dom y devuelve `screen` (consultas de Testing Library acotadas al documento):

```ts
import { renderAstro } from '../utils/render';
import NewsCard from '@components/blocks/NewsCard.astro';

const { screen } = await renderAstro(NewsCard, { props: news });
expect(screen.getByRole('heading', { name: news.title })).toBeInTheDocument();
```

Prefiere consultas accesibles (`getByRole`, `getByLabelText`, `getByText`) a selectores CSS:
así los tests verifican también la accesibilidad.

## Tests de scripts de cliente

Los módulos de cliente (`src/lib/**`) exportan funciones que reciben sus dependencias
(`navigator.geolocation`, el elemento raíz…), así se prueban con dobles sin navegador real.

Para probarlos sobre el marcado real de una página usa `mountAstro`: renderiza con la Container API
y monta el HTML en una `Window` de happy-dom con `user-event` ya configurado:

```ts
const { document, screen, user } = await mountAstro(MapPage);
initDirections(document.querySelector('[data-directions]')!, { geolocation: fakeGeolocation });
await user.click(screen.getByRole('button', { name: /usar mi ubicación/i }));
```

> No uses `// @vitest-environment happy-dom` con componentes `.astro`: en ese entorno Vitest los compila
> para el navegador y la Container API no puede renderizarlos. `waitFor` necesita
> `{ container: document.body }` porque no hay `document` global.
