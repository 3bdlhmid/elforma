// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project site: https://3bdelhamed.github.io/elforma/
  site: 'https://3bdelhamed.github.io',
  base: '/elforma',
  output: 'static',
  integrations: [
    // Every route is emitted twice (ar at the base path, en under /en/),
    // so the sitemap lists both language trees.
    sitemap({
      i18n: {
        defaultLocale: 'ar',
        locales: { ar: 'ar-EG', en: 'en' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
