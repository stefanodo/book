# Página del libro con blog (Astro)

Página de presentación de un libro con blog, hecha con [Astro](https://astro.build):
salida estática, sin framework de UI, CSS propio. Pensada para alojarse gratis en
[Vercel](https://vercel.com) desde un repositorio de GitHub, con botón de compra
que enlaza a Amazon.

> Contenido real: «Teoría de la Variante Fisiológica» del Dr. Fernando
> José Bianco Colmenares (V Edición, Caracas, agosto de 2025).
> Amazon y las entradas del blog son inventados para que la página se vea
> terminada y vendible tal cual. Todo se sustituye desde un único archivo,
> `src/config.ts` (ver la lista de sustitución más abajo).

## Estructura

```
pagina-libro-astro/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── config.ts            ← EDITA AQUÍ: TODO el contenido (ficticio por ahora)
│   ├── content.config.ts    ← definición de la colección del blog
│   ├── content/blog/        ← entradas del blog en Markdown
│   ├── components/          ← Header, Footer, BookCover, NewsletterForm,
│   │                            StickyBuyBar (compra fija en móvil), ShareButtons
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro      ← portada: hero, sinopsis, autor, reseñas, compra
│   │   ├── blog/index.astro ← índice del blog
│   │   ├── blog/[...id].astro
│   │   ├── rss.xml.ts       ← feed RSS del blog
│   │   └── 404.astro
│   └── styles/global.css
├── astro.config.mjs         ← aquí va la URL del dominio definitivo (`site`)
└── package.json
```

## Arrancar en local

Requisitos: Node.js 18 o superior (recomendado 20+).

```bash
npm install
npm run dev
```

Abre http://localhost:4321. Para comprobar la versión de producción:

```bash
npm run build     # genera la carpeta dist/
npm run preview   # sirve dist/ en local
```

## Personalizar el contenido

### Lista de sustitución (contenido ficticio → datos reales)

Todo el contenido comercial está centralizado en **`src/config.ts`**. Para
pasar de la versión ficticia a la real, sustituye:

- [ ] `site.bookTitle`, `site.author`, `site.tagline`, `site.description`
- [ ] `book.amazonUrl` (enlace real de Amazon), `book.format`, `book.pages`,
      `book.publisher`, `book.isbn`
- [ ] `book.rating` y `book.reviewCount` (prueba social real de Amazon)
- [ ] `book.synopsis` (sinopsis real)
- [ ] `excerpt` (primer capítulo real)
- [ ] `audience` (perfiles «para quién es este libro»)
- [ ] `reviews` (reseñas reales, con su fuente)
- [ ] `authorBio` (biografía real)
- [ ] `faqs` (respuestas reales: formatos, envío, ebook…)
- [ ] `contact.email` y `contact.socials`
- [ ] Entradas del blog en `src/content/blog/` (sustituir o borrar las ficticias)
- [ ] Portada real en `public/portada.jpg` e imagen social `public/og-image.jpg`
- [ ] Dominio en `astro.config.mjs` (`site`) y en `public/robots.txt`

No hace falta tocar ningún otro archivo para dejar la página con los datos reales.

### Captura de email (Mailchimp, Buttondown…)

El formulario «Recibe el primer capítulo gratis» viene sin backend. Para activarlo:

1. Crea una cuenta gratuita en [Mailchimp](https://mailchimp.com) o
   [Buttondown](https://buttondown.com) y crea una lista/audiencia.
2. Busca el formulario HTML incrustado que ofrece el servicio y copia la URL
   del atributo `action` (en Mailchimp es algo como
   `https://xxxx.list-manage.com/subscribe/post?u=...&id=...`).
3. Pega esa URL en `newsletter.formAction` dentro de `src/config.ts`.
   Si el servicio usa otro nombre de campo para el email, ajusta también
   `newsletter.emailFieldName` (Mailchimp usa `EMAIL`).
4. En el servicio, configura el correo de bienvenida con el enlace o adjunto
   del primer capítulo.

### Analítica (Plausible o Google Analytics)

Desactivada por defecto. Para activarla, rellena **uno** de los dos campos en
`analytics`, dentro de `src/config.ts`:

- `plausibleDomain`: tu dominio registrado en [Plausible](https://plausible.io)
  (de pago, sin cookies, no necesita banner de consentimiento en la UE).
- `googleAnalyticsId`: tu ID de Google Analytics 4 (`G-XXXXXXXXXX`).
  Ojo: GA4 usa cookies y en la UE requiere banner de consentimiento.

### Portada real

La portada actual es un marcador elegante sin imagen. Cuando tengas la portada:

1. Guarda la imagen como `public/portada.jpg` (ideal: unos 800×1200 px).
2. En `src/pages/index.astro`, sustituye `<BookCover />` por:

   ```astro
   <img src="/portada.jpg" alt={`Portada de ${site.bookTitle}`}
        style="width:100%;max-width:340px;margin-inline:auto;display:block;border-radius:4px 10px 10px 4px;box-shadow:18px 24px 48px rgba(23,20,16,.28);" />
   ```

3. Para compartir en redes, guarda también una imagen `public/og-image.jpg`
   (1200×630 px): es la que usan las etiquetas Open Graph.

### Publicar una entrada del blog

1. Crea un archivo Markdown en `src/content/blog/`, por ejemplo
   `presentacion-en-madrid.md`. El nombre del archivo será la URL:
   `/blog/presentacion-en-madrid`.
2. Empieza el archivo con este encabezado (frontmatter):

   ```markdown
   ---
   title: 'Título de la entrada'
   description: 'Resumen breve para Google y el índice del blog.'
   pubDate: 2026-12-20
   tags: ['novedades']
   ---

   Texto de la entrada en **Markdown**…
   ```

3. Guarda, haz commit y push: Vercel redespliega solo. El índice del blog,
   el RSS y el sitemap se actualizan automáticamente.
4. Para guardar un borrador sin publicar, añade `draft: true` al encabezado.

## Subir a GitHub

1. Crea un repositorio nuevo y vacío en https://github.com/new
   (por ejemplo `pagina-libro`; sin README ni .gitignore, ya los trae el proyecto).
2. En la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Página del libro con blog en Astro"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/pagina-libro.git
   git push -u origin main
   ```

## Desplegar en Vercel

1. Entra en https://vercel.com y crea una cuenta o inicia sesión **con GitHub**
   (así Vercel puede leer tus repositorios).
2. Pulsa **Add New → Project** e importa el repositorio `pagina-libro`.
3. Vercel detecta Astro automáticamente: no hay que cambiar nada
   (comando de build `npm run build`, carpeta de salida `dist`).
4. Pulsa **Deploy**. En un minuto tendrás una URL temporal tipo
   `pagina-libro.vercel.app` para hacer pruebas.
5. A partir de ahí, cada `git push` a `main` redespliega la página sola.

El plan gratuito (Hobby) de Vercel sobra para una página como esta.

## Conectar el dominio propio

Cuando compres el dominio (con el nombre del autor o del libro):

1. En Vercel, entra en el proyecto → **Settings → Domains** y añade el dominio
   (p. ej. `www.nombredelautor.com`). Vercel te dirá qué registros DNS crear.
2. En tu registrador de dominios, crea esos registros (normalmente un `CNAME`
   para `www` y un registro `A` para el dominio raíz). La propagación puede
   tardar de minutos a unas horas; el certificado HTTPS lo emite Vercel gratis.
3. Actualiza la URL definitiva en dos sitios y haz push:
   - `astro.config.mjs` → `site: 'https://www.nombredelautor.com'`
   - `public/robots.txt` → línea `Sitemap:`
4. Comprueba que `https://www.nombredelautor.com/sitemap-index.xml` y
   `/rss.xml` responden con el dominio nuevo.

## SEO incluido

- Título y descripción por página, URL canónica.
- Open Graph y tarjetas de X para compartir en redes.
- Sitemap automático (`@astrojs/sitemap`) y `robots.txt`.
- Feed RSS del blog en `/rss.xml` (`@astrojs/rss`).
- HTML estático: carga muy rápida, que es lo que Google premia.
- Datos estructurados schema.org tipo `Book` (con autor, nota y oferta)
  en la página principal, generados desde `src/config.ts`.

---

## SEO e indexación (buscadores e IA) — estado y pasos de Stefano

URL canónica actual: **https://book-one-snowy.vercel.app** (sin dominio
propio todavía; no comprar dominio ni activar correo/Buttondown hasta que
el cliente responda).

Ya activo en el sitio:

- `robots.txt` abierto a Google, Bing y crawlers de IA (GPTBot,
  OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot,
  Perplexity-User, Google-Extended, Applebot-Extended,
  Meta-ExternalAgent, CCBot, Bingbot), con línea `Sitemap:`.
- `sitemap.xml` en https://book-one-snowy.vercel.app/sitemap.xml
  (generado en `src/pages/sitemap.xml.ts`; se actualiza en cada build).
- `llms.txt` citable en https://book-one-snowy.vercel.app/llms.txt
- Meta robots `index, follow, max-image-preview:large, max-snippet:-1`,
  canonical, Open Graph/Twitter completos y schema.org `@graph`
  (Book + Person + WebPage + WebSite + FAQPage) solo con datos
  verificados (sin precio/páginas/ISBN inventados).
- **IndexNow activo**: la clave pública está publicada en la raíz del
  sitio (`public/<clave>.txt`) y las URLs se enviaron a
  `api.indexnow.org`. Para reenviar tras cambios importantes:

  ```bash
  KEY=$(ls public/*.txt | grep -E '/[0-9a-f]{32}\.txt' | sed 's#.*/##;s#\.txt##')
  curl -X POST https://api.indexnow.org/indexnow \
    -H 'Content-Type: application/json; charset=utf-8' \
    -d "{\"host\":\"book-one-snowy.vercel.app\",\"key\":\"$KEY\",\"keyLocation\":\"https://book-one-snowy.vercel.app/$KEY.txt\",\"urlList\":[\"https://book-one-snowy.vercel.app/\",\"https://book-one-snowy.vercel.app/blog/\",\"https://book-one-snowy.vercel.app/resumen-gratis/\",\"https://book-one-snowy.vercel.app/sitemap.xml\"]}"
  ```

  Respuesta esperada: `200` (aceptado) o `202` (aceptado, clave en
  validación).

### Pasos que debe hacer Stefano con su cuenta (5 minutos)

**Google Search Console** (https://search.google.com/search-console):

1. Inicia sesión con tu cuenta de Google → **Añadir propiedad**.
2. Elige **Prefijo de URL** (no «Dominio», porque aún no hay dominio
   propio) y escribe exactamente `https://book-one-snowy.vercel.app`.
3. Verificación: elige **Etiqueta HTML**. Google mostrará una meta
   `<meta name="google-site-verification" content="XXXX">`. Copia solo
   el valor `XXXX` y pégalo en `seoVerification.google` dentro de
   `src/config.ts` (o pásaselo a Freddie para que lo publique); tras el
   despliegue, pulsa **Verificar**.
4. Ya dentro: **Sitemaps** (menú izquierdo) → escribe `sitemap.xml` →
   **Enviar**. Debe quedar «Correcto».
5. Opcional pero recomendado: **Inspección de URL** → pega
   `https://book-one-snowy.vercel.app/` → **Solicitar indexación**.

**Bing Webmaster Tools** (https://www.bing.com/webmasters):

1. Inicia sesión (puede ser con la misma cuenta de Google).
2. Lo más rápido: **Importar desde Google Search Console** y elige la
   propiedad `https://book-one-snowy.vercel.app` ya verificada; Bing
   importa verificación y sitemap.
3. Si prefieres verificar a mano: **Añadir sitio** →
   `https://book-one-snowy.vercel.app` → método **Meta tag**: copia el
   valor `content` de `<meta name="msvalidate.01" content="XXXX">` en
   `seoVerification.bing` (`src/config.ts`), publica y pulsa **Verify**.
4. **Sitemaps** → enviar `https://book-one-snowy.vercel.app/sitemap.xml`
   (si importaste desde GSC puede venir ya enviado; compruébalo).
5. IndexNow ya está activo: en Bing Webmaster Tools verás la clave en
   **IndexNow** sin hacer nada más.

Cuando exista dominio propio, hay que repetir la verificación con la
nueva URL y actualizar `site` en `astro.config.mjs`, `site.url` en
`src/config.ts`, `public/robots.txt` y `public/llms.txt`.

### Reseñas de Amazon: no verificadas (21 dic 2026)

Se intentó verificar reseñas/valoraciones reales en Amazon
(https://a.co/d/0hDBpo1i): Amazon bloqueó la lectura directa y la
búsqueda web no devolvió ninguna reseña verificable de este libro.
Por tanto **no** se añadió ningún `aggregateRating` ni reseña de Amazon
al schema ni a la página. Pendiente: comprobación manual de la ficha
por Stefano/el cliente; solo entonces importar nota y reseñas reales.
