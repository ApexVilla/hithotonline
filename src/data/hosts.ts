import type { Host } from "../lib/types";

export const hosts: Host[] = [
  {
    id: "wladimir",
    name: "Wladimir Cova",
    role: "Programa en vivo",
    city: "Ciudad Guayana",
    show: "Programa en vivo",
    slot: "6:00 pm a 10:00 pm",
    bio: "",
    photo: "/media/shows/mic.jpg",
  },
  {
    id: "cabina",
    name: "Lista automática",
    role: "Música programada",
    city: "Ciudad Guayana",
    show: "Música programada",
    slot: "El resto del día",
    bio: "",
    photo: "/media/shows/vinyl.jpg",
  },
];

export function hostById(id: string): Host | undefined {
  return hosts.find((host) => host.id === id);
}
