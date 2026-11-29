/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  AMORE · Invitación de primera comunión de Sarah
 * ─────────────────────────────────────────────────────────────────────────────
 *  Todos los datos viven en este archivo. Los componentes no contienen textos.
 *
 *  ⚠️  PENDIENTE (no inventados, confirmar antes de publicar):
 *      - Fecha límite para confirmar (`rsvp.deadline`): provisional, la puse el 12 de diciembre.
 *      - Dirección de la parroquia y del rancho (se usa búsqueda en Maps por nombre).
 * ─────────────────────────────────────────────────────────────────────────────
 */

const base = import.meta.env.BASE_URL;

const weddingConfig = {
  /* ── Metadatos de la página ─────────────────────────────────────────────── */
  meta: {
    lang: 'es',
    title: 'Sarah · Primera comunión',
    description: 'Invitación a la primera comunión de Sarah Benavides Covarrubias.',
  },

  /* ── Protagonista ───────────────────────────────────────────────────────── */
  couple: {
    names: ['Sarah'],
    ampersand: '&', // No se usa con un solo nombre.
    tagline: '¡MI PRIMERA COMUNIÓN!',
    connector: 'y',
    initials: ['S'],
  },

  /* ── Evento ─────────────────────────────────────────────────────────────── */
  event: {
    // Sábado 19 de diciembre de 2026, misa a las 12:00.
    dateTime: '2026-12-19T12:00:00-06:00',
    timeZone: 'America/Mexico_City',
    locale: 'es-MX',
    durationHours: 5,
    calendarTitle: 'Primera comunión de {couple}',
    calendarDescription: 'Misa a las 12:00 hrs en la Parroquia Señor De La Misericordia. Fiesta a las 15:00 hrs en Rancho La Cañita.',
  },

  /* ── Lugares ────────────────────────────────────────────────────────────── */
  // Sin fotos por ahora: el panel usa el color de fondo.
  locations: [
    {
      id: 'ceremonia',
      label: 'Ceremonia',
      name: 'Parroquia Señor de la Misericordia',
      address: '',
      time: 'event',
      photo: '',
      mapsUrl: 'https://www.google.com/maps/place/Parroquia+Señor+de+la+Misericordia/@19.765318,-104.374461,17z/data=!3m1!4b1!4m6!3m5!1s0x842455e7ad655737:0x811b05257b34745a!8m2!3d19.765313!4d-104.3695901!16s%2Fg%2F1tlbjwnl',
    },
    {
      id: 'celebracion',
      label: 'Celebración',
      name: 'Rancho La Cañita',
      address: '',
      time: '15:00',
      photo: '',
      mapsUrl: 'https://www.google.com/maps/place/19°45\'11.2%22N+104°17\'18.1%22W/@19.7529185,-104.2896806,18z/data=!4m4!3m3!8m2!3d19.7531111!4d-104.2883611?authuser=1&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
    },
  ],

  /* ── Textos de las secciones ────────────────────────────────────────────── */
  content: {
    hero: {
      top: 'Sean bienvenidos a', // Línea pequeña arriba del título (vacía = no se muestra).
      eyebrow: 'Mi primera comunión', // Título en mayúsculas (vacío = no se muestra).
      subtitle: '',
      // Nombre grande y, debajo, los dos apellidos en una línea (solo en la portada).
      name: 'Sarah',
      surnames: '', // Apellidos en caligrafía (vacío = no se muestran).
      // Fecha bajo los apellidos.
      date: '19 · Diciembre · 2026',
    },
    welcome: {
      title: 'Queridos familiares y amigos!', // Título con inicial caligráfica, arriba del párrafo.
      // Texto de la familia (palabra por palabra).
      paragraphs: [
        'Con mucha alegría quiero invitarlos a compartir conmigo un momento muy especial en mi vida, mi primera comunión, en la que recibiré por primera vez a Jesús en mi corazón.',
      ],
      family: [
        { label: 'Mis padres', value: ['Daniela Jahel Covarrubias García', 'Jesús Benavides Mora'] },
        { label: 'Mis padrinos', value: ['Jazmín Nuñez Benavides', 'Víctor G. Chavarín Covarrubias'] },
      ],
    },
    date: {
      eyebrow: 'Nuestro día especial',
    },
    location: {
      title: 'Ubicación',
      lead: 'Los esperamos en:',
      hint: 'Encuéntranos aquí',
      button: 'Ver ubicación',
    },
    closing: {
      title: 'Gracias',
      text: 'Con alegría en mi corazón, me preparo para recibir a Jesús y vivir un momento lleno de fe y bendiciones',
      countdownLabel: 'Faltan',
      signature: 'Con amor Sarah',
      countdownUnits: { days: 'días', hours: 'horas', minutes: 'min', seconds: 'seg' },
      countdownDone: '¡Hoy es el gran día!',
    },
  },

  /* ── Itinerario ─────────────────────────────────────────────────────────── */
  itinerary: {
    title: 'Itinerario',
    suffix: 'HRS',
    items: [
      { time: '12:00', title: 'Misa de primera comunión' },
      { time: '15:00', title: 'Fiesta en Rancho La Cañita' },
    ],
  },

  /* ── Código de vestimenta ───────────────────────────────────────────────── */
  dressCode: {
    title: 'Dress code',
    text: 'Será muy lindo que nos acompañen en la gama de colores de la celebración.',
    palette: [
      { name: 'Lila', hex: '#C9B6E0' },
      { name: 'Morado', hex: '#6E5A80' },
      { name: 'Verde olivo', hex: '#6B6E4E' },
      { name: 'Verde salvia', hex: '#B7C2A0' },
      { name: 'Blanco', hex: '#FFFFFF' },
    ],
  },

  /* ── Fotos (desactivadas hasta tener las de Sarah) ──────────────────────── */
  banner: { src: `${base}images/foto-bienvenida.webp`, alt: 'Sarah' },
  locationPhoto: { src: `${base}images/foto-ubicacion.webp`, alt: 'Sarah' },
  endPhoto: { src: `${base}images/galeria-2.webp`, alt: 'Sarah' },

  /* ── Galería ────────────────────────────────────────────────────────────── */
  gallery: {
    title: '', // Sin título (vacío = no se muestra).
    photos: [
      { src: `${base}images/galeria-3.webp`, alt: 'Foto 1', caption: '' },
      { src: `${base}images/galeria-1.webp`, alt: 'Foto 2', caption: '' },
      { src: `${base}images/galeria-5.webp`, alt: 'Foto 3', caption: '' },
      { src: `${base}images/galeria-7.webp`, alt: 'Foto 4', caption: '' },
      { src: `${base}images/galeria-4.webp`, alt: 'Foto 5', caption: '' },
      { src: `${base}images/foto-final.webp`, alt: 'Foto 6', caption: '' },
      { src: `${base}images/galeria-6.webp`, alt: 'Foto 7', caption: '' },
      { src: `${base}images/galeria-8.webp`, alt: 'Foto 8', caption: '' },
    ],
  },

  /* ── Fotos polaroid (debajo del mensaje de bienvenida) ──────────────────── */
  // Dos fotos. Pon los archivos en public/images/ y pon aquí su ruta.
  // Si la lista está vacía, se ven dos marcos vacíos (para revisar la composición).
  polaroids: {
    title: 'Fotos',
    photos: [
      // { src: `${base}images/polaroid-1.jpg`, alt: 'Sarah en el campo', caption: '' },
      // { src: `${base}images/polaroid-2.jpg`, alt: 'Sarah con flores', caption: '' },
      // MUESTRA SOLO LOCAL: quitar esta línea y public/images/polaroid-muestra.jpeg antes de subir.
      { src: `${base}images/polaroid-muestra.jpeg`, alt: 'Muestra 1', caption: '' },
      { src: `${base}images/polaroid-muestra.jpeg`, alt: 'Muestra 2', caption: '' },
    ],
  },

  /* ── Confirmación de asistencia ─────────────────────────────────────────── */
  rsvp: {
    title: 'Confirma asistencia',
    lead: 'Hemos reservado',
    leadStrong: '2 PASES',
    leadTail: 'para ti. Nos encantaría contar con tu presencia en este día tan especial.',
    // Pases incluidos en la invitación (cambiar por el número correcto).
    passes: 2,
    passesText: 'Hemos reservado para ti {n} lugares',
    message: 'Queremos que este día sea inolvidable, por eso te pedimos confirmar tu asistencia',
    // Fecha límite (AAAA-MM-DD). PROVISIONAL: confirmar con la familia.
    deadline: '2026-12-12',
    deadlineLead: 'antes del',
    button: 'Confirma tu asistencia',
    // WhatsApp para confirmar (52 + 10 dígitos).
    whatsapp: '523171049801',
    formUrl: '',
    whatsappMessage:
      'Hola, confirmo mi asistencia a la primera comunión de {couple} el {date}. Mi nombre completo y número de acompañantes: ',
  },

  /* ── Mesa de regalos (oculta: no hay datos todavía) ─────────────────────── */
  gifts: {
    title: 'Mesa de regalos',
    message: '',
  },

  /* ── Crédito (último renglón de la invitación) ──────────────────────────── */
  credit: '@hazloamore',

  /* ── Música (desactivada) ───────────────────────────────────────────────── */
  music: {
    enabled: true,
    src: 'audio/musica.mp3',
    startAt: 15,
    volume: 0.5,
    loop: true,
    labelOn: 'Música: sí',
    labelOff: 'Música: no',
  },

  /* ── Diseño: lila, morado y detalles en verde olivo ─────────────────────── */
  design: {
    colors: {
      olive: '#5E4A72', // Morado: secciones oscuras y botones.
      oliveDeep: '#4A3A5A',
      sage: '#B7C2A0', // Verde olivo claro: detalles.
      mist: '#E6DCF0', // Lila muy claro.
      ivory: '#FBF8FC',
      surface: '#F7F2FA',
      beige: '#E3D9EC',
      brown: '#6B5A7C',
      ink: '#3A3142',
      mauve: '#8E5674', // Color de la portada (marco, cruz y nombre).
      outer: '#F4F2F7', // Blanco grisáceo lila: fondo fuera de la columna y de la pantalla de apertura.
    },
    fonts: {
      names: 'Parfumerie Script',
      script: 'Pinyon Script',
      serif: 'Forum',
    },
    columnMaxWidth: 430,
  },

  /* ── Secciones ──────────────────────────────────────────────────────────── */
  sections: {
    opening: true,
    welcome: true,
    polaroids: false, // Sección de fotos polaroid (apagada a petición de Karen).
    date: false, // Sección "Nuestro día especial" (calendario) quitada a petición de Karen.
    itinerary: false, // Quitado a petición de Karen.
    banner: true, // Foto debajo de bienvenida.
    location: true,
    locationPhoto: true, // Foto debajo de ubicación.
    dressCode: false, // Quitado a petición de Karen.
    gallery: true,
    rsvp: true,
    gifts: false,
    closing: true,
    endPhoto: true, // Foto debajo de la despedida.
  },

  opening: {
    title: 'Tienes una invitación especial',
    button: 'Toca para abrir',
  },
};

export default weddingConfig;
