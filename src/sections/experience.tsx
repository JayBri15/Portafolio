/** Resume la experiencia laboral independiente y la formación académica. */
export function Experience() {
  return (
    <section className="section section-experience" aria-labelledby="experience-title">
      <div className="container experience-grid">
        <div className="experience-heading reveal">
          <p className="eyebrow">06 / Mi recorrido</p>
          <h2 className="section-title" id="experience-title">Aprender.<br /><span>Crear. Evolucionar.</span></h2>
        </div>
        <div className="timeline">
          <article className="timeline-item reveal">
            <span className="timeline-marker" />
            <p className="timeline-type">EXPERIENCIA</p>
            <h3>Editor audiovisual independiente</h3>
            <p>Proyectos personales y colaboraciones con clientes individuales.</p>
          </article>
          <article className="timeline-item reveal">
            <span className="timeline-marker" />
            <p className="timeline-type">EDUCACIÓN</p>
            <h3>Desarrollo de Software</h3>
            <p>Instituto Tecnológico de las Américas (ITLA).</p>
          </article>
        </div>
      </div>
    </section>
  );
}