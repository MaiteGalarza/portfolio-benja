// Todo el texto del portfolio vive acá. Editás acá y se actualiza en toda la página.
// (Copié los textos de la captura: revisalos, sobre todo mails, links y fechas.)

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
    "Soy estudiante de ORT Argentina, estudio inglés hace 3 años y me formé en check-in y atención en aeropuertos con Inter Air. Me mueven los viajes, la música en vivo y conectar gente de todo el mundo.",
};

export const about = {
  eyebrow: "01 — Escuela Técnica ORT Belgrano · TIC",
  title: "Sobre mí",
  paragraphs: [
    "Soy alumno de la Escuela Técnica ORT Belgrano, donde hice todo el secundario, y estoy terminando la especialidad TIC (Tecnologías de la Información y la Comunicación). Me gusta estar en movimiento, conocer gente y descubrir ambientes distintos; por eso me atraen los proyectos y entornos dinámicos.",
    "En el colegio trabajé en varios proyectos en equipo, dentro y fuera del aula. Desde chico me atrae el mundo de la aviación y los viajes, y también todo lo relacionado con los eventos, recitales, producciones audiovisuales y el arte en general.",
    "Todavía estoy descubriendo mi camino, pero tengo claro que quiero seguir en movimiento: participar en proyectos y eventos, conocer distintas formas de trabajar y aprovechar oportunidades para explorar el mundo y conectar con personas de todo tipo.",
  ],
};

export const hunda = {
  logo: "hunda.",
  eyebrow: "Proyecto destacado · ORT",
  title: "Diseño UX/UI",
  text: "En el colegio, con Brigitte y Maite, creamos hunda, una plataforma para conseguir prótesis impresas en 3D para perros. Yo me encargo del diseño UX/UI, desde la landing hasta el dashboard.",
  link: { label: "Conocé hunda en @hunda_ok_", href: "https://instagram.com/hunda_ok_" },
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
  text: "Antes estudié en otro instituto llamado ITESL y hace 3 años estoy en Webster Institute. Ahí aprobé el First Certificate (B2) de Cambridge y ahora me estoy preparando para el Advanced (C1).",
  scaleLabel: "Nivel en Cambridge",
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
  eyebrow: "Intercambio de estudios · 2 semanas",
  stats: [
    { type: "count", to: 11100, label: "km de vuelo", suffix: " km" },
    { type: "count", to: 2, label: "semanas", suffix: "" },
    { type: "text", value: "Earlscliffe", label: "la escuela" },
  ],
  story: [
    "Fue un viaje de intercambio de estudios a Inglaterra. Durante dos semanas estudié en Earlscliffe, una escuela en Folkestone, y conviví con chicos de otros países. Desde el primer día el inglés dejó de ser una materia y pasó a ser el idioma para pedir algo, hacer amigos y entender un chiste. Al principio cuesta, pero a los pocos días ya no lo pensaba: lo hablaba, simplemente.",
    "Había clases de distintos cursos y cada uno elegía el suyo. Yo elegí Breaking Digital, relacionado con los medios de comunicación: armábamos programas de radio, revistas y diarios como si fuéramos un equipo de prensa. Me gustó mucho porque mezclaba el inglés con lo que me interesa: comunicar y contar historias.",
    "Además de las clases, había actividades pensadas para que conozcamos el lugar. Algunos días fuimos a Londres: el Big Ben, el Tower Bridge de día y de noche, el subte. Cada salida era una excusa para practicar, preguntar y conocer gente nueva.",
    "Mirándolo ahora, ese viaje me sirvió para mucho más que el idioma: me animó a hablar en inglés todo el día, a entenderme con gente de otras culturas y a adaptarme rápido a un lugar nuevo, lejos de casa. Justo lo que quiero hacer en el futuro: trabajar en aviación y en eventos, rodeado de gente de todo el mundo.",
  ],
};

export const interAir = {
  eyebrow: "Curso de check-in y análisis de aeropuerto",
  title: "Inter Air",
  text: "Durante tres meses, de diciembre de 2025 a marzo de 2026, aprendí cómo funciona un aeropuerto por dentro: check-in, embarque, atención al pasajero, seguridad y equipaje. Las clases eran en un aula llena de maquetas y aviones. Fue mi primer contacto real con el mundo aeronáutico y me dejó un certificado y muchas ganas de seguir.",
  pass: {
    airline: "INTER AIR",
    course: "Check-in y atención de aeropuerto",
    from: "DIC 2025",
    to: "MAR 2026",
    code: "BM-2026",
  },
};

export const nextStep = {
  eyebrow: "Próximo destino",
  title: "Lic. Gestión Aeroportuaria",
  meta: "Universidad Provincial de Ezeiza · Barrio Uno · 4 años",
  text: "Cuando termine el colegio voy a estudiar la Licenciatura en Gestión Aeroportuaria en la UPE. Es una carrera de 4 años que junta lo que me gusta: la aviación, los aeropuertos, la coordinación y la administración. Con el tiempo voy a ir viendo si es lo que quiero o si prefiero otro camino, pero hoy mi próximo destino es este.",
};

export const contact = {
  title: "¿Hablamos?",
};
