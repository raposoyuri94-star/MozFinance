import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.mozfinance.co.mz',
  // A single small page: inlining the CSS removes a render-blocking request.
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
