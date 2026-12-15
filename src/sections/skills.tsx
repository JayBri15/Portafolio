import { skillGroups } from "../data/portfolio";
import { Icon } from "../components/icons";

/** Construye las tarjetas de habilidades a partir de los datos compartidos. */
export function Skills() {
  return (
    <section className="section section-skills" id="habilidades" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">02 / Lo que hago</p>
            <h2 className="section-title" id="skills-title">Creatividad en <span>acción.</span></h2>
          </div>
          <p>Un conjunto de habilidades visuales para llevar una idea desde el concepto hasta la pieza final.</p>
        </div>
        <div className="skills-grid">
          {/* Cada grupo produce una tarjeta con su resumen y lista de habilidades. */}
          {skillGroups.map(({ number, title, description, backgroundVideo, icon, skills }) => (
            <article className="skill-card reveal" key={number}>
              <div className="skill-card-intro">
                <video
                  className="skill-card-video"
                  src={backgroundVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                />
                <div className="skill-card-top">
                  <span className="card-number">{number}</span>
                  <span className="skill-icon"><Icon name={icon} /></span>
                </div>
                <h3>{title}</h3>
                <p className="skill-description">{description}</p>
              </div>
              <ul className="skill-list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}