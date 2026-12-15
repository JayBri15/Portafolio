import { useEffect, useRef, useState } from "react";
import type { CreativeProject, ProjectMedia } from "../data/portfolio";
import { Icon } from "../components/icons";

export function ProjectGallery({
  project,
  onBack,
}: {
  project: CreativeProject;
  onBack: () => void;
}) {
  const viewerRef = useRef<HTMLDialogElement>(null);
  const [selectedMedia, setSelectedMedia] = useState<ProjectMedia | null>(null);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (selectedMedia && viewer && !viewer.open) viewer.showModal();
    if (!selectedMedia && viewer?.open) viewer.close();
  }, [selectedMedia]);

  const closeViewer = () => viewerRef.current?.close();

  return (
    <>
      <a className="skip-link focus-visible:ring-2 focus-visible:ring-sky-400" href="#project-gallery-content">
        Saltar al contenido
      </a>
      <main className="project-gallery-page" id="project-gallery-content">
        <div className="container">
          <button className="project-gallery-back button button-cv" type="button" onClick={onBack}>
            <Icon name="back" />
            Volver a Selección creativa
          </button>
          <header className="project-gallery-heading">
            <p className="eyebrow">04 / Selección creativa</p>
            <h1 className="section-title">{project.title}</h1>
            <p>{project.description}</p>
          </header>

          {project.media.length ? (
            <div className="project-gallery-grid">
              {project.media.map((media) => (
                <button
                  className="gallery-media-card"
                  type="button"
                  key={media.id}
                  onClick={() => setSelectedMedia(media)}
                  aria-label={`Abrir ${media.type === "video" ? "video" : "imagen"}: ${media.title}`}
                >
                  <span className="gallery-media-preview">
                    {media.type === "image" ? (
                      <img src={media.src} alt={media.alt ?? media.title} loading="lazy" />
                    ) : (
                      <>
                        <video src={media.src} muted autoPlay loop playsInline preload="metadata" />
                        <span className="gallery-video-indicator"><Icon name="play" /></span>
                      </>
                    )}
                  </span>
                  <span className="gallery-media-title">{media.title}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="project-gallery-empty">
              <span className="project-gallery-empty-icon"><Icon name="sparkle" /></span>
              <h2>Galería en preparación</h2>
              <p>Pronto se añadirán aquí los proyectos de {project.title.toLowerCase()}.</p>
            </div>
          )}
        </div>
      </main>

      <dialog
        className="gallery-viewer"
        ref={viewerRef}
        aria-label={selectedMedia?.title}
        onClose={() => setSelectedMedia(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeViewer();
        }}
      >
        {selectedMedia && (
          <>
            <button
              className="gallery-viewer-close"
              type="button"
              aria-label="Cerrar vista ampliada"
              onClick={closeViewer}
            >
              <Icon name="close" />
            </button>
            <div className="gallery-viewer-content">
              {selectedMedia.type === "image" ? (
                <img
                  className="gallery-viewer-media"
                  src={selectedMedia.src}
                  alt={selectedMedia.alt ?? selectedMedia.title}
                />
              ) : (
                <video
                  className="gallery-viewer-media"
                  src={selectedMedia.src}
                  autoPlay
                  controls
                  playsInline
                />
              )}
              <p className="gallery-viewer-title">{selectedMedia.title}</p>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
