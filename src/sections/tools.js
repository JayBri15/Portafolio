import { software } from "../data/portfolio.js";

export function renderTools() {
  const items = software
    .map(
      ({ name, level }, index) => `
        <li class="software-item reveal">
          <span class="software-index">0${index + 1}</span>
          <span class="software-name">${name}</span>
          <span class="software-level"><i></i>${level}</span>
        </li>`,
    )
    .join("");

  return `
    <section class="section section-tools" aria-labelledby="tools-title">
      <div class="container tools-grid">
        <div class="tools-intro reveal">
          <p class="eyebrow">05 / En mi flujo de trabajo</p>
          <h2 class="section-title" id="tools-title">Herramientas<br />para <span>crear.</span></h2>
          <p>Programas que utilizo en mis proyectos, con niveles indicados de forma honesta.</p>
        </div>
        <ul class="software-list">${items}</ul>
      </div>
    </section>`;
}
