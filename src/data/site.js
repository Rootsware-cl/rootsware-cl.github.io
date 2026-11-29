/** Configuración central del sitio. Cambiar aquí el correo actualiza todos los enlaces. */
export const site = {
  name: 'Rootsware',
  email: 'hola@rootsware.cl',
  whatsapp: '+56 9 5006 5224',
  whatsappUrl: 'https://wa.me/56950065224',
};

export const navigation = [
  { label: 'Qué podemos construir', href: '#soluciones' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Infraestructura', href: '#infraestructura' },
  { label: 'Cómo trabajamos', href: '#proceso' },
  { label: 'Rootsware', href: '#rootsware' },
  { label: 'Contacto', href: '#contacto' },
];

/** Ruta segura para recursos locales, compatible con una base de repositorio. */
export function asset(path) {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\//, '')}`;
}

/** Genera un mailto con asunto codificado para cada llamada a la acción. */
export function mailto(subject = '') {
  return subject
    ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${site.email}`;
}
