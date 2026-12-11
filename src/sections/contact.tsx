import { useRef, useState, type FormEvent } from "react";
import { profile } from "../data/portfolio";
import { Icon } from "../components/icons";

type MailProvider = "gmail" | "outlook" | "yahoo" | "default";

const mailProviderLabels: Record<MailProvider, string> = {
  gmail: "Gmail",
  outlook: "Outlook",
  yahoo: "Yahoo Mail",
  default: "correo predeterminado",
};

const mailProviderOptions: { value: MailProvider; label: string; logo?: string }[] = [
  { value: "gmail", label: "Gmail", logo: "/mail-provider-logos/gmail.png" },
  { value: "outlook", label: "Outlook", logo: "/mail-provider-logos/outlook.png" },
  { value: "yahoo", label: "Yahoo Mail", logo: "/mail-provider-logos/yahoo.png" },
  { value: "default", label: "Aplicación predeterminada" },
];

/** Ofrece vías de contacto directo por correo e Instagram. */
export function Contact() {
  const messageDialogRef = useRef<HTMLDialogElement>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [mailProvider, setMailProvider] = useState<MailProvider | "">("");

  const handleMessageSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = senderName.trim();
    const email = senderEmail.trim();
    const body = message.trim();
    if (!name || !email || !body) {
      setFormError("Completa todos los campos antes de continuar.");
      return;
    }

    if (!mailProvider) {
      setFormError("Elige el servicio de correo que prefieres.");
      return;
    }

    setFormError("");
    const subject = `Mensaje desde el portafolio de ${name}`;
    const emailBody = `Nombre: ${name}\nCorreo: ${email}\n\n${body}`;
    const encodedTo = encodeURIComponent(profile.email);
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(emailBody);
    const providerUrls: Record<MailProvider, string> = {
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`,
      outlook: `https://outlook.office.com/mail/deeplink/compose?to=${encodedTo}&subject=${encodedSubject}&body=${encodedBody}`,
      yahoo: `https://compose.mail.yahoo.com/?to=${encodedTo}&subject=${encodedSubject}&body=${encodedBody}`,
      default: `mailto:${profile.email}?subject=${encodedSubject}&body=${encodedBody}`,
    };
    window.open(providerUrls[mailProvider], "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact-section" id="contacto" aria-labelledby="contact-title">
      <div className="container contact-inner reveal">
        <p className="eyebrow">07 / ¿Lo hacemos realidad?</p>
        <h2 id="contact-title">¿Se te ocurrió algo?<br /><span>Hagámoslo realidad.</span></h2>
        <p>Estoy abierto a colaboraciones creativas, proyectos multimedia, oportunidades profesionales y nuevos retos.</p>
        <button
          className="button button-light"
          type="button"
          onClick={() => {
            setFormError("");
            messageDialogRef.current?.showModal();
          }}
        >
          Cuéntame tu idea <Icon name="mail" />
        </button>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
          <a href={profile.instagram} target="_blank" rel="noreferrer">
            <Icon name="instagram" /> {profile.instagramHandle} <Icon name="arrow" />
          </a>
        </div>
      </div>
      <dialog
        className="message-dialog"
        ref={messageDialogRef}
        aria-labelledby="message-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) messageDialogRef.current?.close();
        }}
      >
        <div className="message-dialog-content">
          <div className="message-dialog-heading">
            <div>
              <p className="eyebrow">CONTACTO DIRECTO</p>
              <h3 id="message-dialog-title">Cuéntame tu idea</h3>
            </div>
            <button
              className="message-dialog-close"
              type="button"
              aria-label="Cerrar formulario"
              onClick={() => messageDialogRef.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <p className="message-dialog-copy">
            Elige tu servicio preferido. Se abrirá un borrador dirigido a{" "}
            <strong>{profile.email}</strong> para que lo revises y envíes.
          </p>
          <form className="message-form" onSubmit={handleMessageSubmit}>
            <label>
              Tu nombre
              <input
                autoFocus
                autoComplete="name"
                name="name"
                required
                value={senderName}
                onChange={(event) => setSenderName(event.target.value)}
              />
            </label>
            <label>
              Tu correo
              <input
                autoComplete="email"
                name="email"
                type="email"
                required
                value={senderEmail}
                onChange={(event) => setSenderEmail(event.target.value)}
              />
            </label>
            <fieldset className="mail-provider-fieldset">
              <legend>Servicio de correo</legend>
              <div className="mail-provider-options">
                {mailProviderOptions.map(({ value, label, logo }) => (
                  <label className="mail-provider-option" key={value}>
                    <input
                      type="radio"
                      name="mailProvider"
                      value={value}
                      required
                      checked={mailProvider === value}
                      onChange={() => setMailProvider(value)}
                    />
                    <span className="mail-provider-content">
                      {logo ? <img src={logo} alt="" /> : <Icon name="mail" />}
                      <span>{label}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label>
              Tu mensaje
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </label>
            {formError && <p className="message-form-error" role="alert">{formError}</p>}
            <div className="message-form-actions">
              <button className="button button-primary" type="submit">
                Abrir {mailProvider ? mailProviderLabels[mailProvider] : "correo"} <Icon name="mail" />
              </button>
            </div>
          </form>
        </div>
      </dialog>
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