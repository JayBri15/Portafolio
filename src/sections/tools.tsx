import { software } from "../data/portfolio";

const levelSegments = {
  Básico: 1,
  Intermedio: 2,
  Avanzado: 3,
} as const;

/** Presenta el software creativo con un indicador visual de nivel. */
export function Tools() {
  return (
    <section className="section section-tools" aria-labelledby="tools-title">
      <div className="container tools-grid">
        <div className="tools-intro reveal">
          <p className="eyebrow">05 / En mi flujo de trabajo</p>
          <h2 className="section-title" id="tools-title">Herramientas<br />para <span>crear.</span></h2>
          <p>Programas que utilizo en mis proyectos, con niveles indicados de forma honesta.</p>
        </div>
        <ul className="software-grid" aria-label="Herramientas y nivel de conocimiento">
          {software.map(({ name, level, logo }) => (
            <li className="software-card reveal" key={name}>
              <div className="software-card-top">
                <img className="software-logo" src={logo} alt="" loading="lazy" decoding="async" />
                <span className="software-level-badge">{level}</span>
              </div>
              <h3 className="software-name">{name}</h3>
              <div className="software-meter" aria-hidden="true">
                {[1, 2, 3].map((segment) => (
                  <span
                    className={segment <= levelSegments[level] ? "is-active" : ""}
                    key={segment}
                  />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}