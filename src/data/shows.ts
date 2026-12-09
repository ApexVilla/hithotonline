import type { Show } from "../lib/types";

const ALL = [0, 1, 2, 3, 4, 5, 6];

/**
 * Parrilla real informada por el titular (05/12/2026): programa en vivo de 6 a 10 pm;
 * el resto del tiempo, y los días sin programa en vivo, suena la lista automática.
 */
export const shows: Show[] = [
  {
    id: "musica-dia",
    title: "Música programada",
    hostId: "cabina",
    days: ALL,
    start: "05:00",
    end: "18:00",
    blurb: "Hits, salsa, gaita y urbano, uno tras otro.",
    tone: "hits",
    priority: 1,
    image: "/media/shows/vinyl.jpg",
  },
  {
    id: "en-vivo",
    title: "Programa en vivo",
    hostId: "wladimir",
    days: ALL,
    start: "18:00",
    end: "22:00",
    blurb: "De 6 a 10 de la noche, con Wladimir Cova. Los días sin programa en vivo, la radio sigue con música programada.",
    tone: "salsa",
    priority: 2,
    image: "/media/shows/mic.jpg",
  },
  {
    id: "musica-noche",
    title: "Música programada",
    hostId: "cabina",
    days: ALL,
    start: "22:00",
    end: "05:00",
    blurb: "Hits, salsa, gaita y urbano, toda la noche.",
    tone: "noche",
    priority: 1,
    image: "/media/shows/vinyl.jpg",
  },
];
