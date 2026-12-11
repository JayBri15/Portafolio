import { useEffect, useState } from "react";
import { navigation, profile } from "../data/portfolio";
import { Icon } from "../components/icons";

/** Renderiza el menú adaptable y sincroniza su estado con el desplazamiento de la página. */
export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    // Cambia el aspecto del encabezado al alejarse del inicio.
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    // Observa las secciones enlazadas para marcar como activa la ubicación actual.
    const sections = navigation
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      // Quita el listener y el observer cuando el componente deja de existir.
      window.removeEventListener("scroll", updateScrollState);
      observer.disconnect();
    };
  }, []);

  // Cierra el menú móvil después de navegar a una sección.
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <nav className="navigation container" aria-label="Navegación principal">
        <a className="brand" href="#inicio" aria-label={`${profile.name}, inicio`}>
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <button
          className="menu-toggle focus-visible:ring-2 focus-visible:ring-sky-400"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name="menu" className="menu-icon" />
          <Icon name="close" className="close-icon" />
        </button>
        <div
          className={`nav-menu${menuOpen ? " is-open" : ""}`}
          id="primary-menu"
        >
          {navigation.map(({ label, href }) => (
            <a
              className="nav-link"
              href={href}
              aria-current={activeHref === href ? "location" : undefined}
              onClick={closeMenu}
              key={href}
            >
              {label}
            </a>
          ))}
          <a
            className="button button-small button-outline"
            href={`mailto:${profile.email}?subject=Solicitud%20de%20CV`}
          >
            Solicitar CV <Icon name="arrow" />
          </a>
        </div>
      </nav>
    </header>
  );
}