import { profile } from "../data/portfolio.js";
import { icon } from "../components/icons.js";

export function renderContact() {
  return `
    <section class="contact-section" id="contacto" aria-labelledby="contact-title">
      <div class="container contact-inner reveal">
        <p class="eyebrow">07 / ¿Lo hacemos realidad?</p>
        <h2 id="contact-title">¿Se te ocurrió algo?<br /><span>Hagámoslo realidad.</span></h2>
        <p>Estoy abierto a colaboraciones creativas, proyectos multimedia, oportunidades profesionales y nuevos retos.</p>
        <a class="button button-light" href="mailto:${profile.email}">Cuéntame tu idea ${icon("arrow")}</a>
        <div class="contact-links">
          <a href="mailto:${profile.email}">${icon("mail")} ${profile.email}</a>
          <a href="${profile.instagram}" target="_blank" rel="noreferrer">Instagram ${profile.instagramHandle} ${icon("arrow")}</a>
        </div>
      </div>
    </section>`;
}

export function renderFooter() {
  const year = new Date().getFullYear();

  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <a class="footer-brand" href="#inicio"><span class="brand-mark">${profile.initials}</span>${profile.name}</a>
        <p>Creatividad y tecnología para transformar ideas.</p>
        <span>© ${year} ${profile.name}</span>
      </div>
    </footer>`;
}
