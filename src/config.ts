/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL DE LA PÁGINA DEL LIBRO
 * ============================================================
 *  TODO el contenido actual es FICTICIO y está listo para
 *  sustituir por los datos reales del libro y el autor.
 *  Edita SOLO este archivo para personalizar la página:
 *  título, autor, sinopsis, extracto, reseñas, enlace de
 *  Amazon, redes, etc. Ver la lista de sustitución en el README.
 * ============================================================
 */

export const site = {
  /** Título del libro (ficticio, sustituir) */
  bookTitle: 'La casa de las mareas',
  /** Nombre del autor o autora (ficticio, sustituir) */
  author: 'Elena Vidal',
  /** Frase gancho que aparece bajo el título en la portada */
  tagline:
    'Tres hermanas, una casa frente al mar y un secreto que la marea devuelve cada verano.',
  /** Descripción corta para buscadores y redes sociales (máx. ~160 caracteres) */
  description:
    'Página oficial de «La casa de las mareas», la novela de Elena Vidal. Lee el primer capítulo, descubre las reseñas y consíguela en Amazon.',
  /** Idioma de la página */
  lang: 'es',
};

export const book = {
  /**
   * Enlace de compra en Amazon (ficticio, sustituir por la URL real
   * del libro en Amazon España).
   */
  amazonUrl: 'https://www.amazon.es/dp/EJEMPLO',
  /** Texto del botón de compra */
  buyButtonText: 'Comprar en Amazon',
  /** Datos de la edición (ficticios, sustituir) */
  format: 'Tapa blanda y ebook',
  pages: '384 páginas',
  publisher: 'Editorial Brisa',
  /** Prueba social ficticia: sustituir por la nota y reseñas reales de Amazon */
  rating: '4,7',
  reviewCount: '128 reseñas en Amazon',
  /** ISBN si lo tienes (para datos estructurados SEO); vacío si no */
  isbn: '',
  /** Sinopsis: un párrafo por elemento del array */
  synopsis: [
    'Cuando Clara recibe la llamada que lleva veinte años temiendo, sabe que tendrá que volver a la casa de las mareas: la casa familiar de la costa gallega donde ella y sus hermanas pasaban los veranos, y donde una noche de agosto de 2004 desapareció su hermano pequeño sin dejar rastro.',
    'Lucía, la mayor, quiere vender la casa antes de que se la coma el mar. Nora, la pequeña, se niega a pisarla. Y Clara, atrapada entre las dos, empieza a encontrar en cada habitación una pista de lo que realmente ocurrió aquella noche: una fotografía con una fecha imposible, una carta que nadie recuerda haber escrito, una marea que devuelve objetos que deberían seguir bajo el agua.',
    '«La casa de las mareas» es una novela sobre la memoria, la culpa y los lazos que ni el tiempo ni el mar consiguen deshacer. Una historia que se lee con el corazón en un puño y se cierra con lágrimas de las buenas.',
  ],
};

export const authorBio = {
  heading: 'Sobre la autora',
  /** Biografía ficticia: un párrafo por elemento del array */
  paragraphs: [
    'Elena Vidal nació en A Coruña en 1982 y creció entre veranos de salitre y bibliotecas de barrio. Periodista de formación, ha trabajado quince años contando historias ajenas antes de atreverse con la suya.',
    '«La casa de las mareas» es su primera novela, escrita a lo largo de tres veranos en la misma costa que la inspira. Vive en Madrid, pero en cuanto puede se escapa al norte, donde el mar sigue guardando sus secretos.',
  ],
};

/** Reseñas ficticias: sustituir por reseñas reales */
export const reviews = [
  {
    quote:
      '«Una novela que huele a mar y a infancia. Elena Vidal escribe con una delicadeza que desarma: imposible soltarla.»',
    source: 'Revista Letras del Norte',
  },
  {
    quote:
      '«El misterio te atrapa en el primer capítulo, pero lo que te queda dentro es la historia de las tres hermanas. Preciosa.»',
    source: 'Club de Lectura Entre Líneas',
  },
  {
    quote:
      '«De esos libros que se recomiendan en voz baja, como un secreto. El final me dejó mirando al vacío un buen rato.»',
    source: 'Blog Páginas y Mareas',
  },
];

/** Extracto: «Lee el primer capítulo» (ficticio, sustituir por el real) */
export const excerpt = {
  heading: 'Lee el primer capítulo',
  intro:
    'Empieza a leer ahora mismo. Si el primer capítulo te atrapa, el resto te espera en Amazon.',
  paragraphs: [
    '«La casa olía igual que siempre: a madera húmeda, a sal y a las galletas de anís que la abuela escondía en la lata azul. Clara dejó la maleta en el recibidor y se quedó quieta, escuchando. Veinte años después, la casa seguía respirando al ritmo de las mareas, como si nada hubiera pasado. Como si Tomás fuera a bajar las escaleras de un momento a otro, descalzo y con el pelo mojado.»',
    '«—No deberías haber venido sola —dijo Lucía desde la cocina, sin mirarla—. Esta casa no perdona a quien la deja.»',
    'Clara sonrió sin ganas. Fuera, la marea empezaba a retirarse y dejaba al descubierto las rocas negras de la cala, brillantes como lomos de animales dormidos. En alguna parte de aquella orilla, lo sabía, seguía esperando la verdad.',
  ],
  ctaText: 'Seguir leyendo en Amazon',
};

/** «Para quién es este libro»: perfiles y beneficios (editables) */
export const audience = {
  heading: 'Para quién es este libro',
  items: [
    {
      title: 'Para quien busca una historia que atrape',
      text: 'Capítulos breves y un misterio que se dosifica con maestría: de los que se leen «uno más» hasta las dos de la mañana.',
    },
    {
      title: 'Para amantes de las sagas familiares',
      text: 'Tres hermanas, dos décadas de silencio y una casa que lo ha visto todo. Personajes que se quedan contigo.',
    },
    {
      title: 'Para regalar sin fallar',
      text: 'Emocionante, luminosa y accesible: el regalo perfecto para quien disfruta de la buena narrativa contemporánea.',
    },
    {
      title: 'Para clubes de lectura',
      text: 'Memoria, culpa, perdón y los secretos de familia: temas que dan conversación para toda una tarde.',
    },
  ],
};

/** Preguntas frecuentes (respuestas de ejemplo editables) */
export const faqs = [
  {
    q: '¿En qué formatos está disponible?',
    a: '«La casa de las mareas» está disponible en tapa blanda y en ebook Kindle. Edita esta respuesta en src/config.ts con los formatos reales.',
  },
  {
    q: '¿Dónde puedo comprarlo?',
    a: 'En Amazon, con el botón de compra de esta página. También puedes pedirlo en tu librería habitual indicando el título y la autora.',
  },
  {
    q: '¿Cuánto tarda el envío?',
    a: 'Depende de tu zona y de si tienes Amazon Prime; en la ficha de Amazon verás la fecha exacta de entrega. El ebook se descarga al instante.',
  },
  {
    q: '¿Puedo leerlo en el móvil o la tablet?',
    a: 'Sí, la edición Kindle se lee en cualquier dispositivo con la app gratuita de Kindle, además de en lectores Kindle.',
  },
  {
    q: '¿Habrá continuación?',
    a: 'Elena Vidal ya trabaja en su próxima novela. Suscríbete a la lista de correo de esta página y serás de los primeros en enterarte.',
  },
];

/**
 * Captura de email (sin backend por defecto).
 * Para activarla, pega en `formAction` la URL de acción de tu servicio
 * (Mailchimp, Buttondown, etc.). Ver instrucciones en el README.
 * Si está vacío, el formulario se muestra pero no envía a ningún sitio.
 */
export const newsletter = {
  heading: 'Recibe el primer capítulo gratis',
  text: 'Déjanos tu email y te enviamos el primer capítulo de «La casa de las mareas», además de avisarte de presentaciones, firmas y próximos libros de Elena Vidal. Sin spam.',
  buttonText: 'Quiero leerlo',
  privacyNote:
    'Al suscribirte aceptas recibir correos de la autora. Puedes darte de baja cuando quieras.',
  formAction: '',
  /** Nombre del campo de email que espera tu servicio (Mailchimp: EMAIL) */
  emailFieldName: 'EMAIL',
};

/**
 * Analítica (desactivada por defecto).
 * Rellena UNO de los dos para activarla. Ver README.
 */
export const analytics = {
  /** Dominio registrado en Plausible, p. ej. 'nombredelautor.com' */
  plausibleDomain: '',
  /** ID de Google Analytics 4, p. ej. 'G-XXXXXXXXXX' */
  googleAnalyticsId: '',
};

export const contact = {
  /** Email de contacto (ficticio, sustituir) */
  email: 'hola@elenavidal.example',
  /** Redes sociales ficticias: deja la URL vacía ('') para ocultar una red */
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/elenavidal.escribe' },
    { name: 'X', url: 'https://x.com/elenavidal' },
    { name: 'YouTube', url: '' },
  ],
};
