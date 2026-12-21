// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// IMPORTANTE: cuando tengas el dominio definitivo, cambia `site`
// por la URL real (p. ej. 'https://www.nombredelautor.com').
// Se usa para el sitemap, el RSS y las etiquetas Open Graph.
export default defineConfig({
  site: 'https://book-one-snowy.vercel.app',
  output: 'static',
  integrations: [sitemap()],
});
