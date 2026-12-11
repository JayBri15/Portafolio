import { profile } from "../data/portfolio";
import { Icon } from "../components/icons";

/** Ofrece vías de contacto directo por correo e Instagram. */
export function Contact() {
  return (
    <section className="contact-section" id="contacto" aria-labelledby="contact-title">
      <div className="container contact-inner reveal">
        <p className="eyebrow">07 / ¿Lo hacemos realidad?</p>
        <h2 id="contact-title">¿Se te ocurrió algo?<br /><span>Hagámoslo realidad.</span></h2>
        <p>Estoy abierto a colaboraciones creativas, proyectos multimedia, oportunidades profesionales y nuevos retos.</p>
        <a className="button button-light" href={`mailto:${profile.email}`}>
          Cuéntame tu idea <Icon name="arrow" />
        </a>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
          <a href={profile.instagram} target="_blank" rel="noreferrer">
            Instagram {profile.instagramHandle} <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** Muestra la identidad del portafolio y el año actual en el pie de página. */
export function Footer() {
  // Calcula el año en tiempo de ejecución para que el copyright no quede desactualizado.
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#inicio">
          <span className="brand-mark">{profile.initials}</span>{profile.name}
        </a>
        <p>Creatividad y tecnología para transformar ideas.</p>
        <span>© {year} {profile.name}</span>
      </div>
    </footer>
  );
}