import { renderNavigation, initializeNavigation } from "./sections/navigation.js";
import { renderHero } from "./sections/hero.js";
import { renderAbout } from "./sections/about.js";
import { renderSkills } from "./sections/skills.js";
import { renderAI } from "./sections/ai.js";
import { renderProjects, initializeProjectFilters } from "./sections/projects.js";
import { renderTools } from "./sections/tools.js";
import { renderExperience } from "./sections/experience.js";
import { renderContact, renderFooter } from "./sections/contact.js";

const pageSections = [
  ["site-header", renderNavigation],
  ["hero", renderHero],
  ["about", renderAbout],
  ["skills", renderSkills],
  ["ai", renderAI],
  ["projects", renderProjects],
  ["tools", renderTools],
  ["experience", renderExperience],
  ["contact", renderContact],
  ["site-footer", renderFooter],
];

for (const [containerId, render] of pageSections) {
  const container = document.getElementById(containerId);
  if (!container) {
    throw new Error(`No se encontró el contenedor requerido #${containerId}`);
  }
  container.innerHTML = render();
}

initializeNavigation();
initializeProjectFilters();

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
