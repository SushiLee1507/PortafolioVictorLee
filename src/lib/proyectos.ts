import { getCollection } from 'astro:content';

/** Proyectos de un idioma: primero los destacados y, dentro de cada grupo, los más recientes. */
export async function obtenerProyectos(idioma: string) {
  const todos = await getCollection('proyectos', ({ id }) => id.startsWith(`${idioma}/`));
  return todos.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.date.getTime() - a.data.date.getTime(),
  );
}
