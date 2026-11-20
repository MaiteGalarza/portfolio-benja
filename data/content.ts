// Todo el texto y las rutas de imágenes viven acá.
// Editás acá y se actualiza en toda la página.

export const site = {
  name: "Benjamín Menalled",
  initials: "BM",
  year: 2026,
  email: "bmenalled@gmail.com",
  linkedin: {
    label: "linkedin.com/in/benjaminmenalled",
    href: "https://linkedin.com/in/benjaminmenalled",
  },
};

/**
 * IMÁGENES
 * 1) Poné tus archivos en la carpeta /public/images (ej: public/images/hero.jpg)
 * 2) Escribí acá la ruta que empieza con "/" (ej: "/images/hero.jpg")
 * Mientras un valor esté vacío ("") se ve el recuadro punteado de reserva.
 *
 * Los collages (aboutCollage y londonCollages) conviene exportarlos como un solo PNG
 * (con fondo transparente) ya armados con las fotos rotadas y los marcos.
 */
export const images = {
  hero: "",
  aboutPortrait: "",
  aboutCollage: "",
  hundaMockup: "",
  hundaTeam: "",
  londonBackground: "",
  londonCollages: ["", "", "", ""],
  interAir: ["", "", ""],
  contactBackground: "",
};

export const navLinks = [
  { label: "Inicio", href: "#inicio", match: ["inicio"] },
  { label: "Experiencia", href: "#ingles", match: ["ingles", "londres", "interair"] },
  { label: "Proyectos", href: "#proyectos", match: ["proyectos"] },
  { label: "Sobre mí", href: "#sobre-mi", match: ["sobre-mi"] },
];

// ids de las secciones, en orden, para marcar el link activo del navbar
export const sectionIds = [
  "inicio",
  "sobre-mi",
  "proyectos",
  "ingles",
  "londres",
  "interair",
  "proximo-destino",
  "contacto",
];

export const hero = {
  firstName: "Benjamín",
  lastName: "Menalled",
  tagline: "Diseñador UX/UI. Me preparo para trabajar en aviación y eventos.",
  intro:
    "Soy estudiante de ORT Argentina. Diseño la experiencia de hunda, estudio inglés hace 3 años y me formé en check-in y atención en aeropuertos con Inter Air. Me mueven los viajes, la música en vivo y conocer gente de todo el mundo.",
};

export const about = {
  eyebrow: "01 — Escuela Técnica ORT Belgrano · TIC",
  title: "Sobre mí",
  paragraphs: [
    "Soy alumno de la Escuela Técnica ORT Belgrano, donde hice tanto el primario como el secundario, y estoy terminando la especialidad TIC (Tecnologías de la Información y la Comunicación). Me gusta estar en movimiento, conocer gente y descubrir ambientes distintos, por eso me atraen los proyectos y entornos dinámicos. En el colegio trabajé en varios proyectos en equipo, dentro y fuera del aula.",
    "Desde chico me atrae el mundo de la aviación y los viajes, y también todo lo relacionado a los eventos, recitales, cine, producciones audiovisuales y el arte en general. Todavía estoy descubriendo mi camino, pero tengo claro que quiero seguir en movimiento: participar en proyectos y eventos, conocer distintas formas de trabajar y aprovechar oportunidades para explorar el mundo y conectar con personas de distintas partes del mundo.",
  ],
};

export const hunda = {
  logo: "hunda.",
  eyebrow: "Proyecto destacado · ORT",
  // cada elemento es una línea del título
  title: ["Diseño UX/UI", "en hunda"],
  text: "En el colegio, con Brigitte Blau y Maite Galarza, creamos hunda: una plataforma para conseguir prótesis impresas en 3D para perros. Yo me encargo del diseño UX/UI, desde la landing hasta el dashboard.",
  link: { label: "Conocé hunda en @hunda_ok", href: "https://instagram.com/hunda_ok" },
  team: {
    eyebrow: "El equipo",
    title: "Brigitte, Maite y yo.",
    text: "Brigitte se ocupa del backend y la arquitectura, Maite del frontend y yo del diseño UX/UI: pienso cómo se ve y cómo se usa cada pantalla para que cualquier familia pueda usar hunda sin perderse.",
  },
};

export const english = {
  title: "Inglés",
  years: "3 años",
  institute: "en Webster Institute",
  // bold: true = va en negrita
  text: [
    { text: "Antes estudié en otro instituto llamado " },
    { text: "ITESL", bold: true },
    { text: " y hace 3 años estoy en " },
    { text: "Webster Institute", bold: true },
    {
      text: ". Ahí aprobé el First Certificate (B2) de Cambridge y ahora me estoy preparando para el Advanced (C1).",
    },
  ],
  scaleLabel: "Niveles de Cambridge",
  levels: [
    { code: "A1" },
    { code: "A2" },
    { code: "B1" },
    { code: "B2", note: "First (FCE) aprobado" },
    { code: "C1", note: "Advanced (CAE) preparándome" },
    { code: "C2" },
  ],
  reachedIndex: 3, // B2
  targetIndex: 4, // C1
};

export const london = {
  title: "LONDRES",
  caption: "Intercambio de estudios · 2 semanas",
  route: {
    from: { code: "BUE", city: "Buenos Aires" },
    to: { code: "LHR", city: "Londres" },
  },
  stats: [
    { type: "count", to: 11100, suffix: " km", label: "BUE → LHR" },
    { type: "count", to: 2, suffix: " semanas", label: "de intercambio" },
    { type: "text", value: "Earlscliffe", label: "donde estudié" },
  ],
  story: [
    "Fue un viaje de intercambio de estudios a Inglaterra. Durante dos semanas estudié en Earlscliffe, una escuela en Folkestone, una ciudad chica sobre la costa, y conviví con chicos de otros países. Desde el primer día el inglés dejó de ser una materia y pasó a ser el idioma para todo: para pedir algo, para hacer amigos, para entender un chiste o para organizar un plan. Al principio cuesta, pero a los pocos días ya no lo pensás tanto y simplemente hablás.",
    "Había clases de distintos cursos y cada uno elegía el suyo. Yo elegí Breaking Digital, que estaba relacionado con los medios de comunicación: armábamos programas de radio, revistas y diarios, como si fuéramos un equipo de prensa. Me gustó mucho porque mezclaba el inglés con algo que me interesa, que es comunicar y contar historias. Aprendí muchísimo vocabulario, sobre todo del que no aparece en los libros, y a trabajar en grupo con chicos que hablaban otros idiomas.",
    "Además de las clases, había actividades pensadas para que nos mezcláramos con chicos de otros países, y nos guiaban para recorrer y conocer la ciudad. Algunos días íbamos a Londres: el Big Ben, el Tower Bridge de día y de noche, el subte/tren lleno de gente. Cada salida era una excusa para practicar, preguntar, perderse un poco y conocer gente nueva.",
    "Mirándolo ahora, ese viaje me sirvió para mucho más que el idioma. Me animé a hablar en inglés todo el día, a entenderme con gente de otras culturas y a adaptarme rápido a un lugar nuevo, lejos de casa. Justamente las cosas que me imagino haciendo en el futuro: trabajar en aviación y en eventos, rodeado de gente de todo el mundo.",
  ],
};

export const interAir = {
  eyebrow: "Curso de check-in y auxiliar de aeropuerto",
  title: "Inter Air",
  text: "Durante tres meses, de diciembre de 2025 a marzo de 2026, aprendí cómo funciona un aeropuerto por dentro: check-in, embarque, atención al pasajero, seguridad y equipaje. Las clases eran en el centro, cerca de las oficinas de las aerolíneas, en un aula llena de maquetas y avioncitos. Fue mi primer paso en el mundo aeronáutico y me dejó un certificado y, sobre todo, contactos en la aviación.",
  pass: {
    airline: "INTER AIR",
    course: "Check-in y auxiliar de aeropuerto",
    dates: "DIC 2025 → MAR 2026",
    badge: "Certificado ✓",
  },
};

export const nextStep = {
  eyebrow: "Próximo destino",
  title: "Lic. Gestión Aeroportuaria",
  meta: "Universidad Provincial de Ezeiza, Barrio Uno · 4 años",
  text: "Cuando termine el colegio voy a estudiar la Licenciatura en Gestión Aeroportuaria en la UPE. Es una carrera de 4 años que junta todo lo que me gusta: los aeropuertos, la aviación, las finanzas, la coordinación y la administración, y espero que me abra muchas puertas. Por ahora es la carrera que tengo en mente; con el tiempo voy a ir viendo si es lo que más me gusta o si prefiero otro camino, pero hoy mi próximo destino es este.",
};

export const contact = {
  title: "¿Hablamos?",
};
