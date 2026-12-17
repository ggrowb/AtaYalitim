import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ggrowb.github.io',
  base: '/AtaYalitim',
  output: 'static',
  trailingSlash: 'always',
  build: {
    assets: '_astro',
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
      target: 'es2022',
    },
  },
});
