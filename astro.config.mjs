// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://bizprosolution.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
  // Future-ready i18n architecture for Bangla (/bn/) edition.
  // Enable when translated content is authored:
  // i18n: {
  //   defaultLocale: 'en',
  //   locales: ['en', 'bn'],
  //   routing: {
  //     prefixDefaultLocale: false,
  //   },
  // },
});
