import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://swapnil-advertising.com',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'auto',
    assets: '_astro',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  vite: {
    build: {
      cssMinify: 'lightningcss',
      cssCodeSplit: true,
    },
  },
  integrations: [],
});