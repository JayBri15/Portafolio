// Datos personales compartidos por el encabezado, el hero y los enlaces de contacto.
export const profile = {
  name: "Hardly J Jesus Brito",
  initials: "HJ",
  role: "Multimedia Creative | Video Editor | Motion Graphics Designer",
  email: "jaybri1008@gmail.com",
  instagram: "https://www.instagram.com/hal_li.boi?fqnt=eDhlNHF3eWp3OWVj",
  instagramHandle: "@hal_li.boi",
} as const;

// Define las etiquetas y anclas que conectan el menú con las secciones de la página.
export const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Contacto", href: "#contacto" },
] as const;

// Agrupa habilidades por especialidad; cada icono debe existir en el catálogo de Icon.
export const skillGroups = [
  {
    number: "01",
    title: "Edición de video",
    description:
      "Ritmo, continuidad y detalle para construir piezas audiovisuales claras y atractivas.",
    backgroundVideo: "/Portafolio%20Bucle%20EV.mp4",
    icon: "play",
    skills: [
      "Edición y montaje",
      "Sincronización de audio",
      "Subtítulos y música",
      "Transiciones y efectos",
      "Corrección de color básica",
      "Contenido para redes",
    ],
  },
  {
    number: "02",
    title: "Motion graphics",
    description:
      "Recursos gráficos en movimiento que suman energía y narrativa a cada pieza.",
    backgroundVideo: "/Portafolio%20Bucle%20MG.mp4",
    icon: "motion",
    skills: [
      "Tipografía animada",
      "Animación de logotipos",
      "Animación de elementos",
      "Keyframes",
      "Máscaras y composición",
      "Narrativa visual en movimiento",
    ],
  },
  {
    number: "03",
    title: "Diseño gráfico",
    description:
      "Composición y lenguaje visual aplicados a formatos digitales y piezas gráficas.",
    backgroundVideo: "/Portafolio%20Bucle%20DG.mp4",
    icon: "design",
    skills: [
      "Afiches y flyers",
      "Gráficos para redes",
      "Arte de portada",
      "Branding y logotipos básicos",
      "Tipografía y composición",
      "Paletas de color",
    ],
  },
] as const;

// Herramientas generativas que se muestran en la sección de IA.
export const aiTools = [
  "ChatGPT",
  "Google Gemini",
  "Kling AI",
  "ElevenLabs",
  "Higgsfield AI",
] as const;

// Contenido de la galería; category se usa para filtrar y visual elige el arte de portada.
export const projects = [
  {
    id: "motion-graphics",
    number: "01",
    title: "Motion graphics",
    category: "Motion Graphics",
    context: "Arte personal",
    description:
      "Una selección de animaciones de logotipos, tipografía animada y elementos gráficos creados para contenido digital.",
    visual: "motion",
  },
  {
    id: "edicion-audiovisual",
    number: "02",
    title: "Edición audiovisual",
    category: "Video Editing",
    context: "Proyectos independientes",
    description:
      "Edición de video para YouTube y redes sociales: gameplays, contenido vertical y colaboraciones con clientes individuales.",
    visual: "editing",
  },
] as const;

// Opciones del filtro. Los valores deben coincidir con una categoría o ser "all".
export const projectFilters = [
  { label: "Todos", value: "all" },
  { label: "Video editing", value: "Video Editing" },
  { label: "Motion graphics", value: "Motion Graphics" },
  { label: "Diseño gráfico", value: "Graphic Design" },
  { label: "Contenido IA", value: "AI Content" },
] as const;

// Programas y niveles que se presentan en la sección de herramientas.
export const software = [
  { name: "CapCut", level: "Intermedio", logo: "/tool-logos/capcut.png" },
  { name: "Adobe After Effects", level: "Intermedio", logo: "/tool-logos/after-effects.png" },
  { name: "Canva", level: "Intermedio", logo: "/tool-logos/canva.png" },
  { name: "Adobe Photoshop", level: "Básico", logo: "/tool-logos/photoshop.png" },
  { name: "Adobe Illustrator", level: "Básico", logo: "/tool-logos/illustrator.png" },
] as const;