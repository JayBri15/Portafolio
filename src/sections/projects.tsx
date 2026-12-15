import { useEffect, useState } from "react";
import { projectFilters, projects } from "../data/portfolio";
import { Icon } from "../components/icons";

/** Filtra la galería y renderiza una tarjeta por cada proyecto coincidente. */
export function Projects({ onOpenGallery }: { onOpenGallery: (id: string) => void }) {
  const [activeFilter, setActiveFilter] = useState<string>(projectFilters[0].value);
  // Conserva todos los proyectos para "all" y limita la galería para las demás opciones.
  const visibleProjects = projects.filter(
    (project) => activeFilter === "all" || project.category === activeFilter,
  );

  useEffect(() => {
    // Las tarjetas se vuelven a montar al filtrar; este observer también revela las nuevas.
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".projects-grid .project-card.reveal:not(.is-visible)")
      .forEach((card) => observer.observe(card));

    // Evita dejar observers activos cuando cambia el filtro o se desmonta la sección.
    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <section className="section section-projects" id="proyectos" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">04 / Selección creativa</p>
            <h2 className="section-title" id="projects-title">Trabajo con <span>intención.</span></h2>
          </div>
          <p>Una selección de proyectos. Las portadas son marcadores de posición hasta incorporar el material original.</p>
        </div>
        <div className="project-filters reveal" role="group" aria-label="Filtrar proyectos">
          {projectFilters.map(({ label, value }) => {
            // El estado controla tanto el estilo seleccionado como aria-pressed.
            const isActive = activeFilter === value;
            return (
              <button
                className={`filter-button focus-visible:ring-2 focus-visible:ring-sky-400${isActive ? " is-active" : ""}`}
                type="button"
                data-filter={value}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(value)}
                key={value}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <button
              className="project-card reveal"
              data-category={project.category}
              type="button"
              aria-label={`Abrir galería de ${project.title}`}
              onClick={() => onOpenGallery(project.id)}
              key={project.id}
            >
              <div
                className={`project-cover project-cover-${project.visual}`}
                role="img"
                aria-label={`Marcador de posición para la portada real del proyecto: ${project.title}`}
              >
                <div className="project-cover-ui">
                  <span className="project-cover-label">{project.context}</span>
                  <span className="project-cover-index">
                    {project.number} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <div className="project-cover-placeholder">
                    {project.visual === "motion" ? (
                      <><span className="motion-word">MOTION<span>.</span></span><span className="motion-lines" /></>
                    ) : project.visual === "editing" ? (
                      <><span className="edit-play">▶</span><span className="edit-track"><i /><i /><i /><i /><i /></span></>
                    ) : project.visual === "design" ? (
                      <span className="design-cover-art"><span>VISUAL</span><strong>GRID</strong></span>
                    ) : (
                      <Icon className="ai-cover-icon" name="sparkle" />
                    )}
                    <small>VISTA PREVIA PENDIENTE</small>
                  </div>
                  <span className="cover-footnote">CONTENIDO REAL POR AÑADIR</span>
                </div>
              </div>
              <div className="project-details">
                <div className="project-meta"><span>{project.category}</span><span>{project.context}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="text-link">Ver galería <Icon name="arrow" /></span>
              </div>
            </button>
          ))}
        </div>
        <p className="projects-empty" hidden={visibleProjects.length > 0}>
          No hay proyectos en esta categoría todavía.
        </p>
      </div>
    </section>
  );
}