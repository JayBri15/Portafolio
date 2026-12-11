import { useEffect } from "react";
import { About } from "./sections/about";
import { AI } from "./sections/ai";
import { Contact, Footer } from "./sections/contact";
import { Experience } from "./sections/experience";
import { Hero } from "./sections/hero";
import { Navigation } from "./sections/navigation";
import { Projects } from "./sections/projects";
import { Skills } from "./sections/skills";
import { Tools } from "./sections/tools";

/** Ensambla las secciones del portafolio y activa las animaciones al entrar en pantalla. */
export default function App() {
  useEffect(() => {
    // Muestra cada bloque una sola vez cuando entra en el área visible del navegador.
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
    // Libera la observación al desmontar la aplicación.
    return () => revealObserver.disconnect();
  }, []);

  return (
    <>
      <a
        className="skip-link focus-visible:ring-2 focus-visible:ring-sky-400"
        href="#main"
      >
        Saltar al contenido
      </a>
      <Navigation />
      <main id="main" className="min-h-screen">
        <Hero />
        <About />
        <Skills />
        <AI />
        <Projects />
        <Tools />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}