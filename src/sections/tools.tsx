import { software } from "../data/portfolio";

/** Lista el software creativo y el nivel declarado para cada herramienta. */
export function Tools() {
  return (
    <section className="section section-tools" aria-labelledby="tools-title">
      <div className="container tools-grid">
        <div className="tools-intro reveal">
          <p className="eyebrow">05 / En mi flujo de trabajo</p>
          <h2 className="section-title" id="tools-title">Herramientas<br />para <span>crear.</span></h2>
          <p>Programas que utilizo en mis proyectos, con niveles indicados de forma honesta.</p>
        </div>
        <ul className="software-list">
          {software.map(({ name, level }, index) => (
            <li className="software-item reveal" key={name}>
              <span className="software-index">0{index + 1}</span>
              <span className="software-name">{name}</span>
              <span className="software-level"><i />{level}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}