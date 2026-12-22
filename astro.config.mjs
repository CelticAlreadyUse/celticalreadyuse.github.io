import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://celticalreadyuse.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
