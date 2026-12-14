import site from './site.config.ts';
import { defineE2E } from './standards/config.ts';

// The pages draw a WebGL scene, which headless Chrome renders in software (a few frames a second):
// long timeouts keep it reliable. Reduced motion keeps knots from autoplaying, so each test starts paused.
export default defineE2E(site, {
  timeout: 90_000,
  expectTimeout: 20_000,
  use: { reducedMotion: 'reduce' },
});
