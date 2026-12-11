/** Presenta el retrato completo del autor junto con su perfil personal. */
export function About() {
  return (
    <section className="section section-about" id="sobre-mi" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-visual reveal">
          <div className="about-visual-inner has-photo">
            <img
              className="about-photo"
              src="/yo.jpeg"
              alt="Retrato del autor con camisa a cuadros y teléfono."
            />
          </div>
          <span className="about-vertical">CREATIVIDAD + CURIOSIDAD</span>
        </div>
        <div className="about-copy reveal">
          <p className="eyebrow">01 / Sobre mí</p>
          <h2 className="section-title" id="about-title">Más que solo<br />un creativo <span>más.</span></h2>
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
          <a className="button button-outline text-link" href="#contacto">
            Hablemos de una idea <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}