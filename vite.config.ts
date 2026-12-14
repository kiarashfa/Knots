import { reactRouter } from '@react-router/dev/vite';
import { configDefaults, defineConfig } from 'vitest/config';
import { BASE_PATH } from './src/app/shared/site.ts';

// Vitest runs the engine and component tests without the React Router build plugin.
export default defineConfig({
  base: BASE_PATH,
  plugins: [!process.env.VITEST && reactRouter()],
  // The browser tests in tests/e2e run with Playwright (pnpm test:e2e), not here.
  test: { exclude: [...configDefaults.exclude, 'tests/e2e/**'] },
});
