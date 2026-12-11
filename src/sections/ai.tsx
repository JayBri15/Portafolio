import { aiTools } from "../data/portfolio";
import { Icon } from "../components/icons";

// Tipos de muestra que ocupan los espacios reservados del laboratorio visual.
const showcaseTypes = ["Imágenes", "Video", "Voz", "Recursos animados"];

/** Presenta las herramientas de IA y los formatos que se exploran con ellas. */
export function AI() {
  return (
    <section className="section section-ai" aria-labelledby="ai-title">
      <div className="container ai-grid">
        <div className="ai-copy reveal">
          <p className="eyebrow">03 / Nuevas posibilidades</p>
          <h2 className="section-title" id="ai-title">La IA aporta<br />a la <span>creatividad.</span></h2>
          <p>
            Incorporo herramientas de IA generativa a mi proceso creativo para explorar
            posibilidades visuales, crear recursos audiovisuales y complementar producciones multimedia.
          </p>
          <div className="tool-chips" aria-label="Herramientas de IA utilizadas">
            {aiTools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        </div>
        <div className="ai-showcase reveal">
          <div className="ai-showcase-heading"><span>LABORATORIO VISUAL</span><span>EN EXPLORACIÓN</span></div>
          <div className="ai-showcase-grid">
            {/* Genera un marcador accesible por cada tipo de contenido previsto. */}
            {showcaseTypes.map((type, index) => (
              <div
                className={`ai-placeholder ai-placeholder-${index + 1}`}
                aria-label={`Espacio reservado para una muestra real de ${type.toLowerCase()} generada o asistida con IA`}
                key={type}
              >
                <span className="ai-placeholder-mark"><Icon name="sparkle" /></span>
                <span>{type}</span>
                <small>Muestra por añadir</small>
              </div>
            ))}
          </div>
          <p className="ai-note"><Icon name="sparkle" /> Muestras reales pendientes de añadir. Las herramientas de IA forman parte del proceso creativo.</p>
        </div>
      </div>
    </section>
  );
}