import { skillGroups } from "../data/portfolio.js";
import { icon } from "../components/icons.js";

export function renderSkills() {
  const cards = skillGroups
    .map(
      ({ number, title, description, icon: iconName, skills }) => `
        <article class="skill-card reveal">
          <div class="skill-card-top"><span class="card-number">${number}</span><span class="skill-icon">${icon(iconName)}</span></div>
          <h3>${title}</h3>
          <p class="skill-description">${description}</p>
          <ul class="skill-list">${skills.map((skill) => `<li>${skill}</li>`).join("")}</ul>
        </article>`,
    )
    .join("");

  return `
    <section class="section section-skills" id="habilidades" aria-labelledby="skills-title">
      <div class="container">
        <div class="section-heading reveal">
          <div><p class="eyebrow">02 / Lo que hago</p><h2 class="section-title" id="skills-title">Creatividad en <span>acción.</span></h2></div>
          <p>Un conjunto de habilidades visuales para llevar una idea desde el concepto hasta la pieza final.</p>
        </div>
        <div class="skills-grid">${cards}</div>
      </div>
    </section>`;
}
