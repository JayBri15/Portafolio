import { useEffect, useState } from "react";
import { About } from "./sections/about";
import { AI } from "./sections/ai";
import { Contact, Footer } from "./sections/contact";
import { Experience } from "./sections/experience";
import { Hero } from "./sections/hero";
import { Navigation } from "./sections/navigation";
import { Projects } from "./sections/projects";
import { ProjectGallery } from "./sections/project-gallery";
import { Skills } from "./sections/skills";
import { Tools } from "./sections/tools";
import { projects } from "./data/portfolio";

/** Ensambla las secciones del portafolio y activa las animaciones al entrar en pantalla. */
export default function App() {
  const [galleryId, setGalleryId] = useState(
    () => new URLSearchParams(window.location.search).get("galeria"),
  );
  const selectedProject = projects.find((project) => project.id === galleryId);

  useEffect(() => {
    const handlePopState = () => {
      setGalleryId(new URLSearchParams(window.location.search).get("galeria"));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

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
  }, [selectedProject?.id]);

  const openGallery = (id: string) => {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("galeria", id);
    window.history.pushState({ galleryId: id }, "", nextUrl);
    setGalleryId(id);
    window.scrollTo(0, 0);
  };

  const closeGallery = () => {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete("galeria");
    window.history.replaceState({}, "", nextUrl);
    setGalleryId(null);
    window.requestAnimationFrame(() => {
      document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  if (selectedProject) {
    return <ProjectGallery project={selectedProject} onBack={closeGallery} />;
  }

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
        <Projects onOpenGallery={openGallery} />
        <Tools />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}