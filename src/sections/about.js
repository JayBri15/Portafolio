export function renderAbout() {
  return `
    <section class="section section-about" id="sobre-mi" aria-labelledby="about-title">
      <div class="container about-grid">
        <div class="about-visual reveal" role="img" aria-label="Marcador de posición para una fotografía o espacio creativo personal">
          <div class="about-visual-inner">
            <span class="visual-corner corner-top"></span>
            <span class="about-label">UN POCO DE MI MUNDO</span>
            <span class="about-monogram">HJ<span>.</span></span>
            <span class="visual-caption">REEMPLAZA ESTE ESPACIO<br />CON UNA FOTO PERSONAL</span>
            <span class="visual-corner corner-bottom"></span>
          </div>
          <span class="about-vertical">CREATIVIDAD + CURIOSIDAD</span>
        </div>
        <div class="about-copy reveal">
          <p class="eyebrow">01 / Sobre mí</p>
          <h2 class="section-title" id="about-title">Más que solo<br />un creativo <span>más.</span></h2>
          <p>
            Soy creativo en el mundo multimedia y estudiante de Desarrollo de Software,
            apasionado por la narración visual, el diseño digital y la tecnología.
            Mi experiencia incluye edición audiovisual, motion graphics, diseño gráfico,
            IA generativa y proyectos de desarrollo web colaborativo.
          </p>
          <p>
            Disfruto explorando nuevas herramientas, experimentando con flujos de trabajo
            creativos y transformando ideas en experiencias digitales significativas.
          </p>
          <a class="text-link" href="#contacto">Hablemos de una idea <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>`;
}
