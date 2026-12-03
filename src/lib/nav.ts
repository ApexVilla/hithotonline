export const nav = [
  { href: "/programacion", label: "Programación" },
  { href: "/locutores", label: "Locutores" },
  { href: "/noticias", label: "Noticias" },
  { href: "/ranking", label: "Ranking" },
  { href: "/podcasts", label: "Podcasts" },
  { href: "/eventos", label: "Eventos" },
  { href: "/patrocinios", label: "Patrocinios" },
  { href: "/contacto", label: "Contacto" },
] as const;

export function isCurrent(path: string, href: string): boolean {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}
