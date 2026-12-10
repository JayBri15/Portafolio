import { profile, projectFilters, projects } from "../data/portfolio.js";
import { icon } from "../components/icons.js";

function renderProject(project) {
  return `
    <article class="project-card reveal" data-category="${project.category}">
      <div class="project-cover project-cover-${project.visual}" role="img" aria-label="Marcador de posición para la portada real del proyecto: ${project.title}">
        <div class="project-cover-ui">
          <span class="project-cover-label">${project.context}</span>
          <span class="project-cover-index">${project.number} / 02</span>
          <div class="project-cover-placeholder">
            ${project.visual === "motion" ? '<span class="motion-word">MOTION<span>.</span></span><span class="motion-lines"></span>' : '<span class="edit-play">▶</span><span class="edit-track"><i></i><i></i><i></i><i></i><i></i></span>'}
            <small>VISTA PREVIA PENDIENTE</small>
          </div>
          <span class="cover-footnote">CONTENIDO REAL POR AÑADIR</span>
        </div>
      </div>
      <div class="project-details">
        <div class="project-meta"><span>${project.category}</span><span>${project.context}</span></div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a class="text-link" href="mailto:${profile.email}?subject=${encodeURIComponent(`Consulta sobre ${project.title}`)}">Consultar proyecto ${icon("arrow")}</a>
      </div>
    </article>`;
}

export function renderProjects() {
  const filters = projectFilters
    .map(
      ({ label, value }, index) => `
        <button class="filter-button${index === 0 ? " is-active" : ""}" type="button" data-filter="${value}" aria-pressed="${index === 0}">
          ${label}
        </button>`,
    )
    .join("");

  return `
    <section class="section section-projects" id="proyectos" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-heading reveal">
          <div><p class="eyebrow">04 / Selección creativa</p><h2 class="section-title" id="projects-title">Trabajo con <span>intención.</span></h2></div>
          <p>Una selección de proyectos. Las portadas son marcadores de posición hasta incorporar el material original.</p>
        </div>
        <div class="project-filters reveal" role="group" aria-label="Filtrar proyectos">${filters}</div>
        <div class="projects-grid">${projects.map(renderProject).join("")}</div>
        <p class="projects-empty" hidden>No hay proyectos en esta categoría todavía.</p>
      </div>
    </section>`;
}

export function initializeProjectFilters() {
  const buttons = [...document.querySelectorAll(".filter-button")];
  const cards = [...document.querySelectorAll(".project-card")];
  const emptyState = document.querySelector(".projects-empty");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      buttons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      cards.forEach((card) => {
        const isVisible = filter === "all" || card.dataset.category === filter;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      emptyState.hidden = visibleCount > 0;
    });
  });
}
