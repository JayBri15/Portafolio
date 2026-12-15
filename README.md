# Portafolio de Hardly J Jesus Brito

Portafolio personal adaptable para presentar trabajo multimedia, motion graphics,
diseño y herramientas creativas. Está construido con React, TypeScript, Vite y
Tailwind CSS, junto con estilos propios para conservar la identidad visual.

## Ejecutar localmente

Instala las dependencias e inicia el servidor de desarrollo desde la raíz:

```sh
npm install
npm run dev
```

Abre la URL que muestra Vite. Para generar una versión de producción, ejecuta
`npm run build`; los archivos listos para publicar quedan en `dist/`.

## Formulario de contacto

El formulario prepara un borrador dirigido al correo de contacto en Gmail,
Outlook, Yahoo Mail o la aplicación de correo predeterminada que elija la
persona. El visitante debe revisar y enviar el mensaje desde el servicio
seleccionado; el sitio no lo envía automáticamente.

## Estructura

```text
index.html                 Documento y metadatos SEO
styles.css                 Estilos propios y utilidades Tailwind
vite.config.ts             Vite, React y Tailwind CSS
tsconfig.json              Configuración estricta de TypeScript
src/
  main.tsx                 Punto de entrada React
  App.tsx                  Composición de la página y animaciones de entrada
  components/
    icons.tsx               Catálogo tipado de iconos SVG reutilizables
  data/
    portfolio.ts            Datos editables del perfil, habilidades y proyectos
  sections/
    navigation.tsx          Navegación, menú móvil y sección activa
    hero.tsx                Presentación principal
    about.tsx               Perfil personal
    skills.tsx              Categorías de habilidades creativas
    ai.tsx                  Herramientas y muestras de IA
    projects.tsx            Galería y filtros interactivos
    tools.tsx               Software y niveles declarados
    experience.tsx          Experiencia y educación
    contact.tsx             Contacto y pie de página
```

Cada sección es un componente React independiente. Los datos compartidos están
tipados en `src/data/portfolio.ts`; los estilos Tailwind se pueden combinar con
las clases propias y breakpoints de `styles.css`.

## Personalización y contenido

1. Actualiza el perfil, enlaces, habilidades, herramientas y proyectos en
  `src/data/portfolio.ts`.
2. Sustituye los marcadores visuales en `hero.tsx`, `about.tsx`, `ai.tsx` y
  `projects.tsx` con imágenes o videos propios. Usa texto alternativo descriptivo
   y formatos optimizados; no presentes los marcadores como trabajos reales.
3. Añade enlaces de proyecto reales en sus registros cuando estén disponibles.
   Los botones de consulta actuales abren un correo para no inventar destinos.
4. El botón «Solicitar CV» abre un correo porque no se proporcionó un archivo CV.
   Cuando exista, cambia el enlace por el archivo de CV real.
5. Si se añaden categorías de proyecto, actualiza `projectFilters` y asigna una
   categoría coincidente a cada elemento de `projects`.

Los niveles de software y el recorrido se limitan a la información proporcionada.
Las muestras de IA y las imágenes personales se identifican explícitamente como
espacios pendientes.

## Accesibilidad y rendimiento

- Estructura semántica, encabezados, enlaces descriptivos y navegación por teclado.
- Menú móvil con estado `aria-expanded`, filtros con `aria-pressed` y enlace para
  saltar al contenido.
- Contraste basado en la paleta especificada y soporte para `prefers-reduced-motion`.
- Sin imágenes de stock ni dependencias de JavaScript externas. La tipografía remota
  es opcional; se usan fuentes sans-serif de respaldo si no está disponible.
- Las animaciones de entrada usan `IntersectionObserver`; los SVG de interfaz son
  inline y decorativos para lectores de pantalla.
