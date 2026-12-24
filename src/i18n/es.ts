// Todos los textos de la interfaz en español. Para inglés se crea en.ts con las mismas claves.
export const es = {
  idioma: 'es',
  nombre: 'Victor Lee',
  intro: 'Estudiante de último año de Ingeniería de Software. Busco una pasantía en TI o desarrollo de software.',
  menu: [
    { id: 'proyectos', texto: 'Proyectos', href: '/es/proyectos' },
    { id: 'sobre', texto: 'Sobre mí', href: '/es/sobre-mi' },
    { id: 'contacto', texto: 'Contacto', href: '/es/contacto' },
  ],
  navPrincipal: 'Principal',
  inicio: 'Inicio',
  hrefInicio: '/es',
  saltar: 'Saltar al contenido',
  verProyecto: 'Ver proyecto',
  verCodigo: 'Ver código',
  descargarCV: 'Descargar CV',
  cvPendiente: 'CV (PENDIENTE)',
} as const;

export type Seccion = (typeof es.menu)[number]['id'];
