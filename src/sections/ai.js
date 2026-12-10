import { aiTools } from "../data/portfolio.js";
import { icon } from "../components/icons.js";

const showcaseTypes = ["Imágenes", "Video", "Voz", "Recursos animados"];

export function renderAI() {
  const showcase = showcaseTypes
    .map(
      (type, index) => `
        <div class="ai-placeholder ai-placeholder-${index + 1}" aria-label="Espacio reservado para una muestra real de ${type.toLowerCase()} generada o asistida con IA">
          <span class="ai-placeholder-mark">${icon("sparkle")}</span>
          <span>${type}</span>
          <small>Muestra por añadir</small>
        </div>`,
    )
    .join("");

  return `
    <section class="section section-ai" aria-labelledby="ai-title">
      <div class="container ai-grid">
        <div class="ai-copy reveal">
          <p class="eyebrow">03 / Nuevas posibilidades</p>
          <h2 class="section-title" id="ai-title">La IA aporta<br />a la <span>creatividad.</span></h2>
          <p>
            Incorporo herramientas de IA generativa a mi proceso creativo para explorar
            posibilidades visuales, crear recursos audiovisuales y complementar producciones multimedia.
          </p>
          <div class="tool-chips" aria-label="Herramientas de IA utilizadas">
            ${aiTools.map((tool) => `<span>${tool}</span>`).join("")}
          </div>
        </div>
        <div class="ai-showcase reveal">
          <div class="ai-showcase-heading"><span>LABORATORIO VISUAL</span><span>EN EXPLORACIÓN</span></div>
          <div class="ai-showcase-grid">${showcase}</div>
          <p class="ai-note">${icon("sparkle")} Muestras reales pendientes de añadir. Las herramientas de IA forman parte del proceso creativo.</p>
        </div>
      </div>
    </section>`;
}
