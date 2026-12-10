import { profile } from "../data/portfolio.js";
import { icon } from "../components/icons.js";

export function renderHero() {
  return `
    <section class="hero section-shell" id="inicio" aria-labelledby="hero-title">
      <div class="hero-grid container">
        <div class="hero-copy">
          <p class="eyebrow"><span class="status-dot"></span> Creatividad que conecta ideas</p>
          <p class="hero-greeting">Hola, soy</p>
          <h1 id="hero-title">Hardly J<br /><span>Jesus Brito</span></h1>
          <p class="hero-role">${profile.role}</p>
          <p class="hero-description">
            Combino creatividad y tecnología para crear contenido visual atractivo,
            desarrollar soluciones digitales y dar vida a las ideas.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#proyectos">Explora mi trabajo ${icon("arrow")}</a>
            <a class="text-link" href="#sobre-mi">Conóceme <span aria-hidden="true">↗</span></a>
          </div>
          <a class="hero-social" href="${profile.instagram}" target="_blank" rel="noreferrer">
            Instagram <span>${profile.instagramHandle}</span> ${icon("arrow")}
          </a>
        </div>
        <div class="hero-art" aria-label="Espacio reservado para una imagen o pieza audiovisual personal">
          <div class="art-orbit orbit-one"></div>
          <div class="art-orbit orbit-two"></div>
          <div class="art-glow"></div>
          <div class="art-frame">
            <div class="art-frame-top"><span>CREATIVE PROCESS</span><span>01 — 04</span></div>
            <div class="art-placeholder">
              <span class="placeholder-cross cross-one">+</span>
              <div class="placeholder-monogram">${profile.initials}</div>
              <span class="placeholder-caption">UN ESPACIO PARA TU<br />TRABAJO VISUAL</span>
              <span class="placeholder-cross cross-two">+</span>
            </div>
            <div class="art-frame-bottom"><span>VISUAL STORYTELLING</span><span class="equalizer"><i></i><i></i><i></i><i></i><i></i></span></div>
          </div>
          <div class="floating-note"><span class="note-icon">${icon("sparkle")}</span><span>Ideas en<br /><strong>movimiento</strong></span></div>
          <span class="art-index">MULTIMEDIA / 2026</span>
        </div>
      </div>
      <a class="scroll-cue" href="#sobre-mi"><span></span> Desliza para explorar</a>
    </section>`;
}
