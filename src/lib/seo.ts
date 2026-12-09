/**
 * Secciones que hoy solo tienen contenido de ejemplo: se ven en el sitio, pero
 * quedan fuera del sitemap y con noindex. Cuando una tenga datos reales de la
 * emisora, bórrala de esta lista.
 */
export const examplePaths = [
  "/eventos",
  "/locutores",
  "/noticias",
  "/podcasts",
  "/programacion",
  "/ranking",
];

export const isExample = (path: string) =>
  examplePaths.some((base) => path.replace(/\/$/, "") === base || path.startsWith(`${base}/`));
