import { profile } from "../data/portfolio";
import { Icon } from "../components/icons";

/** Presenta el nombre, la especialidad y el acceso principal al portafolio. */
export function Hero() {
  return (
    <section className="hero section-shell" id="inicio" aria-labelledby="hero-title">
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Creatividad que conecta ideas</p>
          <p className="hero-greeting">Hola, soy</p>
          <h1 id="hero-title">
            Hardly J{" "}
            <small className="hero-name-note">(Sí, mi segundo nombre es una J y ya)</small>
            <br />
            <span>Jesus Brito</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-description">
            Combino creatividad y tecnología para crear contenido visual atractivo,
            desarrollar soluciones digitales y dar vida a las ideas.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">
              Explora mi trabajo 
            </a>
            <a className="button button-outline" href="#sobre-mi">
              Conóceme
            </a>
          </div>
        </div>
        <div className="hero-art" aria-label="Escena de un pingüino editor trabajando frente a un portátil">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <div className="art-frame">
            <div className="art-frame-top"><span>CREATIVE PROCESS</span><span>01 — 04</span></div>
            <div className="art-placeholder art-placeholder-image">
              <img
                className="hero-photo"
                src="/Pablo%20editor.jpeg"
                alt="Pingüino con audífonos editando video en una laptop; la escena se muestra desde la mesa hacia arriba."
              />
            </div>
            <div className="art-frame-bottom">
              <span>VISUAL STORYTELLING</span>
              <span className="equalizer"><i /><i /><i /><i /><i /></span>
            </div>
          </div>
          <div className="floating-note">
            <span className="note-icon"><Icon name="sparkle" /></span>
            <span>Ideas en<br /><strong>movimiento</strong></span>
          </div>
          <span className="art-index">MULTIMEDIA / 2026</span>
        </div>
      </div>
      <a className="scroll-cue" href="#sobre-mi"><span /> Desliza para explorar</a>
    </section>
  );
}