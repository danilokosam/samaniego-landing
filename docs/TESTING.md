# Testing

**Vitest** + **Astro Container API** + **happy-dom** + **Testing Library**.
Flujo de trabajo: **TDD** — primero el test (rojo), luego la implementación (verde), luego refactor.

```bash
bun run test         # una pasada (también se ejecuta dentro de `bun run build`)
bun run test:watch   # modo observación
bun run test:e2e     # build de producción + tests en navegador real (Playwright)
bun run test:e2e:only -- -g "carrusel"   # solo e2e (sobre el último build), filtrando por nombre
```

> Vitest se ejecuta con Node (el binario lo lanza `bun run`): sus workers no son compatibles con el runtime
> de Bun en Windows. Astro sigue corriendo sobre Bun en dev/build.

## Estructura

```
tests/
├── setup.ts          # matchers de jest-dom
├── utils/render.ts   # renderAstro() y parseHTML()
├── unit/             # lógica pura: paginación, URLs de mapas, ranking de lugares…
├── dom/              # componentes y páginas renderizados y consultados como un usuario
└── e2e/              # Playwright: navegador real contra el build (rendimiento, scroll, primer pintado)
```

## Tests end-to-end (Playwright)

Para lo que solo se ve en un navegador real: fluidez del scroll, primer pintado, comportamiento con el tiempo.
Corren contra `astro preview` (build de producción) en dos proyectos, **móvil** (Pixel 7) y **escritorio**,
con el **Chrome del sistema** (`channel: 'chrome'`); sin Chrome: `bunx playwright install chromium` y
`PW_CHANNEL=chromium`. No forman parte de `bun run build` (son más lentos, ~2,5 min).

- `scroll.spec.ts`: ida y vuelta rápida en cada página con la CPU ×4; ningún frame > 60 ms al volver a bajar
  ni quieto arriba. El carrusel no gira fuera de pantalla.
- `first-paint.spec.ts`: foto del hero y títulos visibles desde el primer pintado.
- Utilidades en `tests/e2e/helpers.ts`: `throttleCpu()`, `measureFrames()`, `wheel()`.

Úsalos para comprobar cambios de rendimiento o visuales sin revisar todo a mano: ejecuta solo el spec
afectado (`bun run test:e2e:only -- scroll.spec.ts --project=movil`).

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
