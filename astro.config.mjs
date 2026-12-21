// @ts-check
import { defineConfig } from 'astro/config';

// IMPORTANTE: cuando tengas el dominio definitivo, cambia `site`
// por la URL real (p. ej. 'https://www.nombredelautor.com') y actualiza
// también `site.url` en src/config.ts, public/robots.txt,
// public/llms.txt y el archivo de clave IndexNow.
// Se usa para el sitemap (/sitemap.xml, generado en
// src/pages/sitemap.xml.ts), el RSS, canonical y Open Graph.
export default defineConfig({
  site: 'https://book-one-snowy.vercel.app',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
});
