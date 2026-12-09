/**
 * Secciones que NO deben salir en Google: quedan fuera del sitemap y con noindex.
 * Hoy está vacía a pedido del dueño (09/12/2026): todo se indexa. Las secciones
 * con contenido de ejemplo son /eventos, /locutores, /noticias, /podcasts,
 * /programacion y /ranking; agrégalas aquí para volver a ocultarlas.
 */
export const examplePaths: string[] = [];

export const isExample = (path: string) =>
  examplePaths.some((base) => path.replace(/\/$/, "") === base || path.startsWith(`${base}/`));
