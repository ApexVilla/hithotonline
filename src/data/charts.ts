import type { ChartSong } from "../lib/types";

export const genres = [
  { id: "hot", label: "Hit Hot" },
  { id: "salsa", label: "Salsa" },
  { id: "merengue", label: "Merengue" },
  { id: "gaita", label: "Gaita" },
  { id: "reggaeton", label: "Reggaetón" },
  { id: "joropo", label: "Joropo" },
  { id: "pop", label: "Pop latino" },
] as const;

export type GenreId = (typeof genres)[number]["id"];

const covers = [
  "/media/shows/vinyl.jpg",
  "/media/shows/stage.jpg",
  "/media/shows/concert.jpg",
  "/media/shows/dance.jpg",
  "/media/shows/guitar.jpg",
  "/media/shows/drums.jpg",
  "/media/shows/festival.jpg",
  "/media/shows/mixer.jpg",
  "/media/shows/headphones.jpg",
  "/media/shows/mic.jpg",
  "/media/shows/singer.jpg",
  "/media/shows/nightclub.jpg",
  "/media/shows/street.jpg",
  "/media/shows/piano.jpg",
  "/media/shows/radio.jpg",
  "/media/shows/crowd.jpg",
  "/media/shows/studio.jpg",
  "/media/shows/city.jpg",
  "/media/shows/caracas.jpg",
];

function withCover(list: Omit<ChartSong, "cover">[], offset = 0): ChartSong[] {
  return list.map((song, index) => ({
    ...song,
    cover: covers[(index + offset) % covers.length],
  }));
}

const hot: Omit<ChartSong, "cover">[] = [
  { rank: 1, artist: "Oscar D'León", title: "Llorarás", genre: "Salsa", move: "up", weeks: 9 },
  { rank: 2, artist: "Gran Coquivacoa", title: "Sin rencor", genre: "Gaita", move: "same", weeks: 14 },
  { rank: 3, artist: "Karol G", title: "Provenza", genre: "Reggaetón", move: "up", weeks: 6 },
  { rank: 4, artist: "Elvis Crespo", title: "Suavemente", genre: "Merengue", move: "down", weeks: 11 },
  { rank: 5, artist: "Simón Díaz", title: "Caballo viejo", genre: "Pasaje", move: "same", weeks: 20 },
  { rank: 6, artist: "Carlos Baute y Marta Sánchez", title: "Colgando en tus manos", genre: "Pop latino", move: "up", weeks: 4 },
  { rank: 7, artist: "Guaco", title: "Sentir zuliano", genre: "Gaita", move: "new", weeks: 1 },
  { rank: 8, artist: "Bad Bunny", title: "Tití me preguntó", genre: "Reggaetón", move: "down", weeks: 8 },
  { rank: 9, artist: "Juan Luis Guerra", title: "La bilirrubina", genre: "Merengue", move: "same", weeks: 7 },
  { rank: 10, artist: "Frankie Ruiz", title: "Tu con él", genre: "Salsa", move: "up", weeks: 5 },
  { rank: 11, artist: "Marc Anthony", title: "Vivir mi vida", genre: "Salsa", move: "up", weeks: 6 },
  { rank: 12, artist: "Daddy Yankee", title: "Gasolina", genre: "Reggaetón", move: "same", weeks: 18 },
  { rank: 13, artist: "Rubén Blades", title: "Decisiones", genre: "Salsa", move: "same", weeks: 9 },
  { rank: 14, artist: "Chino y Nacho", title: "Mi niña bonita", genre: "Pop latino", move: "down", weeks: 4 },
  { rank: 15, artist: "Jerry Rivera", title: "Amores como el nuestro", genre: "Salsa", move: "same", weeks: 7 },
  { rank: 16, artist: "Rawayana", title: "Feriado", genre: "Pop latino", move: "new", weeks: 2 },
  { rank: 17, artist: "Servando y Florentino", title: "Una fan enamorada", genre: "Pop latino", move: "up", weeks: 5 },
  { rank: 18, artist: "Nacho", title: "Báilame", genre: "Reggaetón", move: "down", weeks: 3 },
  { rank: 19, artist: "Oscar D'León", title: "Mi bajo y yo", genre: "Salsa", move: "same", weeks: 8 },
  { rank: 20, artist: "Grupo Niche", title: "Cali pachanguero", genre: "Salsa", move: "same", weeks: 11 },
];

const salsa: Omit<ChartSong, "cover">[] = [
  { rank: 1, artist: "Oscar D'León", title: "Llorarás", genre: "Salsa", move: "same", weeks: 18 },
  { rank: 2, artist: "Willie Colón y Rubén Blades", title: "Pedro Navaja", genre: "Salsa", move: "up", weeks: 12 },
  { rank: 3, artist: "Frankie Ruiz", title: "Tu con él", genre: "Salsa", move: "up", weeks: 7 },
  { rank: 4, artist: "Héctor Lavoe", title: "El cantante", genre: "Salsa", move: "same", weeks: 15 },
  { rank: 5, artist: "Eddie Santiago", title: "Lluvia", genre: "Salsa romántica", move: "down", weeks: 6 },
  { rank: 6, artist: "Adolescent's Orquesta", title: "Persona ideal", genre: "Salsa", move: "new", weeks: 2 },
];

const merengue: Omit<ChartSong, "cover">[] = [
  { rank: 1, artist: "Elvis Crespo", title: "Suavemente", genre: "Merengue", move: "same", weeks: 16 },
  { rank: 2, artist: "Juan Luis Guerra", title: "La bilirrubina", genre: "Merengue", move: "up", weeks: 10 },
  { rank: 3, artist: "Olga Tañón", title: "Es mentiroso", genre: "Merengue", move: "up", weeks: 5 },
  { rank: 4, artist: "Toño Rosario", title: "Kulikitaka", genre: "Merengue", move: "same", weeks: 8 },
  { rank: 5, artist: "Sergio Vargas", title: "La quiero a morir", genre: "Merengue", move: "down", weeks: 4 },
  { rank: 6, artist: "Wilfrido Vargas", title: "El baile del perrito", genre: "Merengue", move: "new", weeks: 1 },
];

const gaita: Omit<ChartSong, "cover">[] = [
  { rank: 1, artist: "Gran Coquivacoa", title: "Sin rencor", genre: "Gaita", move: "same", weeks: 22 },
  { rank: 2, artist: "Guaco", title: "Sentir zuliano", genre: "Gaita", move: "up", weeks: 9 },
  { rank: 3, artist: "Gran Coquivacoa", title: "Las cabras", genre: "Gaita", move: "up", weeks: 6 },
  { rank: 4, artist: "Maracaibo 15", title: "Viejo año", genre: "Gaita", move: "same", weeks: 13 },
  { rank: 5, artist: "Guaco", title: "Virgen de Chiquinquirá", genre: "Gaita", move: "down", weeks: 11 },
  { rank: 6, artist: "Maracaibo 15", title: "Palo palo", genre: "Gaita", move: "new", weeks: 2 },
];

const reggaeton: Omit<ChartSong, "cover">[] = [
  { rank: 1, artist: "Karol G", title: "Provenza", genre: "Reggaetón", move: "up", weeks: 6 },
  { rank: 2, artist: "Bad Bunny", title: "Tití me preguntó", genre: "Reggaetón", move: "down", weeks: 8 },
  { rank: 3, artist: "Rauw Alejandro", title: "Todo de ti", genre: "Reggaetón", move: "same", weeks: 10 },
  { rank: 4, artist: "Feid", title: "Normal", genre: "Reggaetón", move: "up", weeks: 3 },
  { rank: 5, artist: "Myke Towers", title: "Lala", genre: "Reggaetón", move: "down", weeks: 5 },
  { rank: 6, artist: "Young Miko y Feid", title: "Classy 101", genre: "Reggaetón", move: "new", weeks: 1 },
];

const joropo: Omit<ChartSong, "cover">[] = [
  { rank: 1, artist: "Pedro Elías Gutiérrez", title: "Alma llanera", genre: "Joropo", move: "same", weeks: 30 },
  { rank: 2, artist: "Simón Díaz", title: "Caballo viejo", genre: "Pasaje", move: "same", weeks: 24 },
  { rank: 3, artist: "Simón Díaz", title: "Tonada de luna llena", genre: "Tonada", move: "up", weeks: 8 },
  { rank: 4, artist: "Reynaldo Armas", title: "Me emborraché pa' olvidarla", genre: "Joropo", move: "up", weeks: 4 },
  { rank: 5, artist: "Tradicional llanero", title: "Pajarillo", genre: "Joropo", move: "same", weeks: 12 },
  { rank: 6, artist: "Tradicional llanero", title: "Quirpa", genre: "Joropo", move: "new", weeks: 2 },
];

const pop: Omit<ChartSong, "cover">[] = [
  { rank: 1, artist: "Carlos Baute y Marta Sánchez", title: "Colgando en tus manos", genre: "Pop latino", move: "up", weeks: 7 },
  { rank: 2, artist: "Franco De Vita", title: "Un buen perdedor", genre: "Pop latino", move: "same", weeks: 9 },
  { rank: 3, artist: "Ricardo Montaner", title: "La cima del cielo", genre: "Pop latino", move: "down", weeks: 5 },
  { rank: 4, artist: "Servando y Florentino", title: "Una fan enamorada", genre: "Pop latino", move: "up", weeks: 3 },
  { rank: 5, artist: "Camilo", title: "Millones", genre: "Pop latino", move: "same", weeks: 6 },
  { rank: 6, artist: "Sebastián Yatra", title: "Tacones rojos", genre: "Pop latino", move: "new", weeks: 1 },
];

export const charts: Record<GenreId, ChartSong[]> = {
  hot: withCover(hot, 0),
  salsa: withCover(salsa, 3),
  merengue: withCover(merengue, 6),
  gaita: withCover(gaita, 9),
  reggaeton: withCover(reggaeton, 12),
  joropo: withCover(joropo, 2),
  pop: withCover(pop, 15),
};
