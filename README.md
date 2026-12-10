# Portafolio de Hardly J. Jesus Brito

Portafolio personal adaptable para presentar trabajo multimedia, motion graphics,
diseño y herramientas creativas. Está construido con HTML semántico, CSS y módulos
ES de JavaScript nativo; no requiere framework ni dependencias de compilación.

## Ejecutar localmente

Los módulos ES deben servirse mediante HTTP. Desde la raíz del proyecto, inicia
cualquier servidor estático, por ejemplo:

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000`. También se puede publicar directamente en un hosting
estático que sirva `index.html`, `styles.css` y `src/`.

## Estructura

```text
index.html                 Documento, metadatos SEO y puntos de montaje
styles.css                 Diseño, responsive, estados accesibles y movimiento
src/
  main.js                  Montaje de módulos e inicialización de interacciones
  components/
    icons.js               Catálogo pequeño de iconos SVG reutilizables
  data/
    portfolio.js           Datos editables del perfil, habilidades y proyectos
  sections/
    navigation.js          Navegación, menú móvil y sección activa
    hero.js                Presentación principal
    about.js               Perfil personal
    skills.js              Categorías de habilidades creativas
    ai.js                  Herramientas y muestras de IA
    projects.js            Galería, tarjetas y filtros
    tools.js               Software y niveles declarados
    experience.js          Experiencia y educación
    contact.js             Contacto y pie de página
```

Cada sección se renderiza desde su propio módulo y se monta en su contenedor
semántico. Los datos compartidos están en `src/data/portfolio.js`, evitando
duplicarlos entre las vistas. `src/main.js` es el punto de entrada y conecta las
interacciones; los estilos y breakpoints están centralizados en `styles.css`.

## Personalización y contenido

1. Actualiza el perfil, enlaces, habilidades, herramientas y proyectos en
   `src/data/portfolio.js`.
2. Sustituye los marcadores visuales en `hero.js`, `about.js`, `ai.js` y
   `projects.js` con imágenes o videos propios. Usa texto alternativo descriptivo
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
