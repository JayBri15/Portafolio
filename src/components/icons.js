const iconPaths = {
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  play: '<path d="m9 6 10 6-10 6V6Z"/>',
  motion: '<path d="M4 12h4l3-7 4 14 3-7h2"/><path d="M4 5v.01M20 19v.01"/>',
  design: '<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  sparkle: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};

export function icon(name, className = "") {
  const paths = iconPaths[name];
  if (!paths) {
    throw new Error(`Icono desconocido: ${name}`);
  }

  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}
