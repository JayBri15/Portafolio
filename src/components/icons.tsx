import type { ReactNode } from "react";

// Reúne las formas SVG para reutilizar iconos con el mismo estilo en toda la interfaz.
const iconPaths = {
  arrow: <path d="M7 17 17 7M7 7h10v10" />,
  download: (
    <>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M5 20h14" />
    </>
  ),
  play: <path d="m9 6 10 6-10 6V6Z" />,
  pause: <path d="M9 5v14M15 5v14" />,
  back: <path d="M19 12H5m7 7-7-7 7-7" />,
  motion: (
    <>
      <path d="M4 12h4l3-7 4 14 3-7h2" />
      <path d="M4 5v.01M20 19v.01" />
    </>
  ),
  design: (
    <>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  sparkle: (
    <>
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
      <path d="m19 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
} satisfies Record<string, ReactNode>;

type IconName = keyof typeof iconPaths;

/** Dibuja el icono solicitado y permite añadir clases para ajustar su presentación. */
export function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}