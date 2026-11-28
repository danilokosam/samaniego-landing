/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

/**
 * Vitest con la configuración de Vite de Astro (alias, plugins, .astro).
 * - tests/unit: lógica pura (entorno node).
 * - tests/dom:  componentes renderizados con la Container API y consultados con Testing Library.
 * Los tests de scripts de cliente declaran `// @vitest-environment happy-dom`.
 */
export default getViteConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
    setupFiles: ['tests/setup.ts'],
    restoreMocks: true,
  },
});
