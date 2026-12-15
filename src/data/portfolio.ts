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

export type ProjectMedia =
  | { id: string; title: string; src: string; type: "image"; alt?: string }
  | { id: string; title: string; src: string; type: "video"; alt?: string };

export type CreativeProject = {
  id: string;
  number: string;
  title: string;
  category: string;
  context: string;
  description: string;
  visual: "motion" | "editing" | "design" | "ai";
  media: readonly ProjectMedia[];
};

// Cada tarjeta representa una categoría y su media se añade después a la galería correspondiente.
export const projects: readonly CreativeProject[] = [
  {
    id: "motion-graphics",
    number: "01",
    title: "Motion graphics",
    category: "Motion Graphics",
    context: "Arte personal",
    description:
      "Una selección de animaciones de logotipos, tipografía animada y elementos gráficos creados para contenido digital.",
    visual: "motion",
    media: [
      {
        id: "animacion-logo-sigid",
        title: "Animación logo SIGID",
        src: "/projects/Animacion%20Logo%20SIGID.mp4",
        type: "video",
      },
      {
        id: "practica-modulo-1",
        title: "Práctica módulo 1",
        src: "/projects/Practica%20Modulo%201.mp4",
        type: "video",
      },
      {
        id: "practica-modulo-3",
        title: "Práctica módulo 3",
        src: "/projects/Practica%20Modulo%203%20-%202.0.mp4",
        type: "video",
      },
      {
        id: "practica-modulo-4",
        title: "Práctica módulo 4",
        src: "/projects/Practica%20Modulo%204.mp4",
        type: "video",
      },
      {
        id: "rocket-animation",
        title: "Rocket Animation",
        src: "/projects/Rocket%20Animation%202.0.mp4",
        type: "video",
      },
    ],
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
    media: [
      {
        id: "short-3-wwha",
        title: "Short 3 WWHA",
        src: "/projects/Short%203%20WWHA.mp4",
        type: "video",
      },
      {
        id: "short-1-wwha",
        title: "Short 1 WWHA",
        src: "/projects/Short%201%20WWHA.mp4",
        type: "video",
      },
      {
        id: "short-2-wwha",
        title: "Short 2 WWHA",
        src: "/projects/Short%202%20WWHA.mp4",
        type: "video",
      },
    ],
  },
  {
    id: "diseno-grafico",
    number: "03",
    title: "Diseño gráfico",
    category: "Graphic Design",
    context: "Proyectos independientes",
    description:
      "Composición, identidad visual y piezas gráficas para formatos digitales e impresos.",
    visual: "design",
    media: [
      {
        id: "conjunto-1",
        title: "Conjunto 1",
        src: "/projects/Conjunto%201.png",
        type: "image",
        alt: "Cuatro variaciones de color del logotipo Tato sobre fondos claros.",
      },
      {
        id: "conjunto-2",
        title: "Conjunto 2",
        src: "/projects/Conjunto%202.png",
        type: "image",
        alt: "Cuatro variaciones del logotipo Tato sobre fondos azules y de color.",
      },
      {
        id: "logo-v0",
        title: "Logo v0",
        src: "/projects/Logo%20v0.png",
        type: "image",
        alt: "Ilustración de un pingüino con pico naranja sobre fondo blanco.",
      },
      {
        id: "sigid-1",
        title: "SIGID 1",
        src: "/projects/SIGID%201.png",
        type: "image",
        alt: "Logotipo SIGID formado por tres barras azules y texto negro.",
      },
      {
        id: "sigid-2",
        title: "SIGID 2",
        src: "/projects/SIGID%202.png",
        type: "image",
        alt: "Logotipo SIGID con un símbolo geométrico azul y texto negro.",
      },
      {
        id: "sigid-app-1",
        title: "SIGID app 1",
        src: "/projects/SIGID%20app%201.png",
        type: "image",
        alt: "Icono de aplicación SIGID con barras azules sobre fondo negro redondeado.",
      },
      {
        id: "sigid-app-2",
        title: "SIGID app 2",
        src: "/projects/SIGID%20app%202.png",
        type: "image",
        alt: "Icono de aplicación SIGID con símbolo geométrico azul sobre fondo negro redondeado.",
      },
      {
        id: "entrena-en-pareja",
        title: "Entrena en pareja",
        src: "/projects/Entrena%20en%20Pareja.jpg",
        type: "image",
        alt: "Afiche promocional de entrenamiento en pareja con tres personas en un gimnasio.",
      },
    ],
  },
  {
    id: "contenido-ia",
    number: "04",
    title: "Contenido IA",
    category: "AI Content",
    context: "Exploración creativa",
    description:
      "Imágenes y recursos audiovisuales creados con herramientas de inteligencia artificial.",
    visual: "ai",
    media: [],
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