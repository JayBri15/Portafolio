import { navigation, profile } from "../data/portfolio.js";
import { icon } from "../components/icons.js";

export function renderNavigation() {
  const links = navigation
    .map(({ label, href }) => `<a class="nav-link" href="${href}">${label}</a>`)
    .join("");

  return `
    <header class="site-header">
      <nav class="navigation container" aria-label="Navegación principal">
        <a class="brand" href="#inicio" aria-label="${profile.name}, inicio">
          <span class="brand-mark">${profile.initials}</span>
          <span class="brand-name">${profile.name}</span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-menu" aria-label="Abrir menú">
          ${icon("menu", "menu-icon")}
          ${icon("close", "close-icon")}
        </button>
        <div class="nav-menu" id="primary-menu">
          ${links}
          <a class="button button-small button-outline" href="mailto:${profile.email}?subject=Solicitud%20de%20CV">Solicitar CV ${icon("arrow")}</a>
        </div>
      </nav>
    </header>`;
}

export function initializeNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-menu");
  const navLinks = [...document.querySelectorAll(".nav-link")];

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("is-open", !expanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      menu.classList.remove("is-open");
    });
  });

  const sections = navigation
    .map(({ href }) => document.querySelector(href))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isCurrent = link.hash === `#${entry.target.id}`;
          if (isCurrent) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );

  sections.forEach((section) => observer.observe(section));

  window.addEventListener(
    "scroll",
    () => header.classList.toggle("is-scrolled", window.scrollY > 24),
    { passive: true },
  );
}
