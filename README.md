# Página del libro con blog (Astro)

Página de presentación de un libro con blog, hecha con [Astro](https://astro.build):
salida estática, sin framework de UI, CSS propio. Pensada para alojarse gratis en
[Vercel](https://vercel.com) desde un repositorio de GitHub, con botón de compra
que enlaza a Amazon.

> ⚠️ **Todo el contenido actual es ficticio**: el libro «La casa de las mareas»,
> la autora Elena Vidal, la sinopsis, el extracto, las reseñas, la nota de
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
