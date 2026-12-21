/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL — Dr. Fernando José Bianco Colmenares
 *  «Teoría de la Variante Fisiológica Aplicada al Sexo y la
 *  Función Sexual», V Edición (Caracas, agosto de 2025).
 *  Pendiente: enlace exacto de Amazon, precio y páginas de la
 *  ficha (Amazon bloqueó la consulta automática el 21-12-2026).
 * ============================================================
 */

export const site = {
  bookTitle: 'Teoría de la Variante Fisiológica',
  seoTitle:
    'Teoría de la Variante Fisiológica · V Edición | Dr. Fernando Bianco',
  fullTitle:
    'TEORÍA DE LA VARIANTE FISIOLÓGICA: Teoría de la Variante Fisiológica aplicada al sexo y a la función sexual - V Edición',
  author: 'Dr. Fernando José Bianco Colmenares',
  tagline:
    'La obra fundamental de la Escuela Bianco, en su quinta edición.',
  description:
    'Compra en Amazon «Teoría de la Variante Fisiológica» (V Edición, 2025) del Dr. Fernando José Bianco Colmenares, Premio Rubén Hernández al Libro del Año 2026.',
  lang: 'es',
  /** URL canónica actual (Vercel). Cambiar solo cuando exista dominio propio. */
  url: 'https://book-one-snowy.vercel.app',
  keywords:
    'Teoría de la Variante Fisiológica, Fernando Bianco, sexología, función sexual, Escuela Bianco, CIPPSV, Premio Rubén Hernández, libro de sexología',
};

/**
 * Verificación de buscadores (hueco preparado, sin cuentas creadas):
 * cuando Stefano verifique la propiedad en Google Search Console /
 * Bing Webmaster Tools con el método «etiqueta HTML», pega aquí solo el
 * valor de `content` de cada meta y vuelve a publicar. Vacío = no se emite.
 */
export const seoVerification = {
  google: '', // <meta name="google-site-verification" content="...">
  bing: '', //   <meta name="msvalidate.01" content="...">
};

export const book = {
  /** Enlace oficial de Amazon del libro, del perfil @factorbianco */
  amazonUrl: 'https://a.co/d/0hDBpo1i',
  buyButtonText: 'Comprar en Amazon',
  format: 'V Edición · Caracas, agosto de 2025',
  pages: 'Escuela Bianco · CIPPSV',
  publisher: 'CIPPSV — Escuela Bianco',
  rating: '★',
  reviewCount: 'Premio Rubén Hernández al Libro del Año 2026',
  isbn: '',
  synopsis: [
    '¿Y si la respuesta a cómo funciona la sexualidad humana estuviera en la propia fisiología? Esa es la pregunta que el Dr. Fernando José Bianco Colmenares lleva respondiendo desde 1973, cuando diseñó el experimento de la variante fisiológica, y que esta quinta edición presenta actualizada y completa.',
    'La Teoría de la Variante Fisiológica sostiene que el sexo y su función se comprenden desde la condición de variabilidad del organismo: la capacidad natural de responder, que la cultura y la discriminación pueden estrechar o dejar florecer. De ahí su ley más citada: a mayor discriminación, menor variabilidad fisiológica del sexo y su función.',
    'Con definiciones, conceptos, postulados, axiomas, leyes y principios, la obra construye un marco formal y explicativo para estudiar el sexo y la función sexual como campo científico independiente: la base teórica de la Escuela Bianco y de generaciones de médicos sexólogos formados en el CIPPSV. Ciencia al servicio de la comprensión del ser humano.',
  ],
};

export const authorBio = {
  heading: 'Sobre el autor',
  /** Foto profesional del autor: guarda el archivo en public/autor.svg
      y pon aquí '/autor.svg'. Vacío = monograma elegante. */
  photo: '/autor.svg',
  photoAlt: 'Retrato del Dr. Fernando José Bianco Colmenares, fundador del CIPPSV y de la Escuela Bianco',
  paragraphs: [
    'El Dr. Fernando José Bianco Colmenares es médico cirujano por la Universidad Central de Venezuela (1967), especialista en Psiquiatría por Temple University, Filadelfia (1972), doctor en Medicina y especialista en Sexología Médica. En 1975 fundó en Caracas el Centro de Investigaciones Psiquiátricas, Psicológicas y Sexológicas de Venezuela (CIPPSV), institución pionera en el estudio científico de la sexología.',
    'Fue presidente de la Asociación Mundial de Sexología (1985–1989) y de la Federación Latinoamericana de Sociedades de Sexología y Educación Sexual, y es autor, entre otras obras, del «Manual Diagnóstico en Sexología» y de «Avances en sexología médica». Su trabajo ha formado a generaciones de especialistas y defiende una idea sencilla y poderosa: comprender antes que juzgar.',
  ],
};

/** Reconocimientos y citas públicas sobre la obra */
export const reviews = [
  {
    quote:
      '«Premio Rubén Hernández al Libro del Año por “Teoría de la Variante Fisiológica”, en el Congreso Latinoamericano de Sexología y Educación Sexual, Ciudad de México.»',
    source: 'FLASSES · 2026',
  },
  {
    quote:
      '«Una figura internacionalmente reconocida: de los sexólogos que han trabajado para hacer de la sexología una ciencia con campo de acción independiente.»',
    source: 'Manual de Técnicas en Sexología Médica · CIPPSV',
  },
  {
    quote:
      '«La ciencia al servicio de la comprensión del ser humano.»',
    source: 'Dr. Fernando José Bianco Colmenares',
  },
];

export const excerpt = {
  heading: 'La idea central',
  intro:
    'El corazón de la teoría, en pocas líneas. El desarrollo completo —experimento, postulados y aplicaciones clínicas— está en el libro.',
  paragraphs: [
    '«La variante fisiológica es la condición de variabilidad del organismo que le permite funcionar. Aplicada al sexo y su función, explica por qué toda persona posee la condición de responder ante la estimulación sexual, y cómo esa respuesta se modula entre lo fisiológico y lo sociocultural.»',
    '«A mayor discriminación, menor variabilidad fisiológica del sexo y su función.» — Ley de Bianco',
    'Desde esa base, la Escuela Bianco distingue entre lo sano y lo enfermo con criterio fisiológico, y entre lo aceptado y lo rechazado con criterio sociocultural: dos miradas que no deben confundirse si se quiere comprender, diagnosticar y tratar con rigor.',
  ],
  ctaText: 'Quiero el libro completo',
};

export const audience = {
  heading: 'Para quién es este libro',
  items: [
    {
      title: 'Para médicos y sexólogos',
      text: 'El marco teórico de referencia de la Escuela Bianco: definiciones, postulados y leyes para fundamentar diagnóstico y tratamiento.',
    },
    {
      title: 'Para psicólogos y terapeutas',
      text: 'Una mirada fisiológica que complementa la clínica de pareja y de la función sexual, sin prejuicios y con método.',
    },
    {
      title: 'Para estudiantes e investigadores',
      text: 'La obra que ayudó a proclamar la sexología como campo independiente del conocimiento, ahora en su quinta edición.',
    },
    {
      title: 'Para quien quiere comprender',
      text: 'Ciencia, evidencia y respeto a la naturaleza humana: una lectura que cambia la forma de mirar la sexualidad.',
    },
  ],
};

export const faqs = [
  {
    q: '¿Qué es la Teoría de la Variante Fisiológica?',
    a: 'Es la teoría del Dr. Fernando José Bianco Colmenares que explica el sexo y la función sexual desde la condición de variabilidad del organismo: toda persona posee la condición de responder ante la estimulación sexual, y esa respuesta se modula entre lo fisiológico y lo sociocultural. Su ley más citada es: «A mayor discriminación, menor variabilidad fisiológica del sexo y su función».',
  },
  {
    q: '¿Quién es el autor del libro?',
    a: 'El Dr. Fernando José Bianco Colmenares, médico cirujano por la Universidad Central de Venezuela (1967), especialista en Psiquiatría por Temple University, Filadelfia (1972), doctor en Medicina y especialista en Sexología Médica. En 1975 fundó en Caracas el CIPPSV y fue presidente de la Asociación Mundial de Sexología (1985–1989).',
  },
  {
    q: '¿Qué edición es esta?',
    a: 'La quinta edición, publicada en Caracas en agosto de 2025 por la Escuela Bianco / CIPPSV, con la teoría actualizada.',
  },
  {
    q: '¿Dónde puedo comprarlo?',
    a: 'En Amazon, con el botón de compra de esta página. También puedes llegar desde el enlace del perfil oficial de Instagram, @factorbianco.',
  },
  {
    q: '¿Es un libro solo para especialistas?',
    a: 'Está escrito con rigor científico y es referencia para profesionales, pero su idea central —comprender la sexualidad desde la fisiología y sin discriminación— interesa a cualquier lector curioso.',
  },
  {
    q: '¿Qué otros libros tiene el autor?',
    a: 'Entre otros, el «Manual Diagnóstico en Sexología» (cuya cuarta edición, MDS IV, apareció en 2026) y «Avances en sexología médica» (Editorial Síntesis, 2015).',
  },
  {
    q: '¿Qué premio recibió el libro?',
    a: 'El Premio Rubén Hernández al Libro del Año 2026, otorgado en el Congreso Latinoamericano de Sexología y Educación Sexual, celebrado en Ciudad de México.',
  },
  {
    q: '¿Dónde encuentro el Manual Diagnóstico en Sexología (MDS IV)?',
    a: 'La cuarta edición, «Manual Diagnóstico en Sexología IV Edición: MDS IV», tiene su propia página en https://mdsiv.vercel.app y también está disponible en Amazon.',
  },
  {
    q: '¿Cómo sigo las novedades del autor?',
    a: 'En su Instagram oficial, @factorbianco, y en los canales del CIPPSV. En esta misma página tienes el resumen gratuito de la idea central del libro.',
  },
];

export const newsletter = {
  heading: 'Lee gratis la idea central del libro',
  text: 'Déjanos tu email y te enviamos el resumen de la Teoría de la Variante Fisiológica: la definición, el experimento de 1973 y la Ley de Bianco. Además, novedades de la Escuela Bianco. Sin spam.',
  buttonText: 'Enviarme el resumen gratis',
  /* Texto de privacidad junto al formulario: ver `privacy` al final
     de este archivo y NewsletterForm.astro (enlace a /privacidad/). */
  formAction: 'https://buttondown.com/api/emails/embed-subscribe/factorbianco',
  emailFieldName: 'email',
};

export const analytics = {
  plausibleDomain: '',
  googleAnalyticsId: '',
};

export const contact = {
  email: '',
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/factorbianco/' },
    { name: 'CIPPSV', url: 'https://cippsv.com.ve/' },
  ],
};

/** Qué se lleva el lector: beneficios concretos */
export const learnings = [
  'La definición de variante fisiológica y el experimento de 1973 que la fundamenta',
  'La Ley de Bianco: cómo la discriminación estrecha la respuesta sexual',
  'La distinción entre lo sano/enfermo y lo aceptado/rechazado, sin confundirlos',
  'Definiciones, conceptos, postulados, axiomas y principios de la teoría',
  'Aplicaciones clínicas para diagnóstico y tratamiento en sexología médica',
  'Por qué la sexología es un campo científico independiente',
];

/** Otros libros del autor: venta cruzada con enlaces oficiales */
export const otherBooks = [
  {
    title: 'Manual Diagnóstico en Sexología · MDS IV',
    text: 'Cuarta edición del manual de referencia para el diagnóstico en sexología médica, presentado por la Escuela Bianco.',
    url: 'https://mdsiv.vercel.app',
    cta: 'Ver su página',
    secondaryUrl: 'https://amzn.eu/d/06lUBKZU',
    secondaryCta: 'Ver en Amazon',
  },
  {
    title: 'Manual de Sexología',
    text: 'La obra práctica de la Escuela Bianco para profesionales y estudiantes de la sexología clínica.',
    url: 'https://a.co/d/0gMyyKIO',
    cta: 'Ver en Amazon',
    secondaryUrl: '',
    secondaryCta: '',
  },
  {
    title: 'Avances en sexología médica',
    text: 'Editorial Síntesis, 2015. Una puesta al día de la disciplina de la mano de uno de sus pioneros.',
    url: 'https://www.instagram.com/factorbianco/',
    cta: 'Más en @factorbianco',
    secondaryUrl: '',
    secondaryCta: '',
  },
];

/**
 * Privacidad / RGPD. Responsable: datos públicos del CIPPSV
 * (cippsv.com.ve/sedes-y-nucleos), indicados por Stefano el 21 dic 2026.
 */
export const privacy = {
  controller: 'Centro de Investigaciones Psiquiátricas, Psicológicas y Sexológicas de Venezuela (CIPPSV) — Escuela Bianco, Torre Bianco, Avenida Paramaconi, Urbanización San Bernardino, Caracas 1010, Venezuela · info@cippsv.com.ve · +58 212 551-3055',
  authority: 'la autoridad de protección de datos de tu país de residencia (en España, la Agencia Española de Protección de Datos, AEPD)',
  purpose: 'enviarte el resumen gratuito de la idea central de «Teoría de la Variante Fisiológica» y, después, novedades de la Escuela Bianco sobre la obra del autor',
  shortPurpose: 'enviarte el resumen gratuito y novedades de la Escuela Bianco',
  processorName: 'Buttondown',
  processorPrivacyUrl: 'https://buttondown.com/legal/privacy',
};
