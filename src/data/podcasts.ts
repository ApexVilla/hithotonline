import type { Podcast } from "../lib/types";

export const podcasts: Podcast[] = [
  {
    id: "cartas",
    title: "Cartas desde lejos",
    host: "Andreína Solórzano",
    blurb: "Historias cortas de quien se fue y de quien se quedó esperando el audio. Una ciudad por episodio.",
    image: "/media/shows/city.jpg",
    episodes: [
      {
        id: "cartas-12",
        title: "Madrid en diciembre",
        duration: "24 min",
        date: "2026-11-20",
        summary:
          "Una sala prestada en Lavapiés, un furro en el metro y la llamada del domingo con Valencia. Episodio de ejemplo: el audio todavía no está publicado.",
      },
      {
        id: "cartas-11",
        title: "El invierno de Santiago",
        duration: "21 min",
        date: "2026-11-06",
        summary:
          "Cómo se arma una hallaca con ingredientes sustitutos y una playlist que no entiende de estaciones. Nota de muestra, sin archivo de audio.",
      },
      {
        id: "cartas-10",
        title: "Turno de noche en São Paulo",
        duration: "19 min",
        date: "2026-10-23",
        summary:
          "Un conductor de app oye la señal entre un viaje y el siguiente. Texto de ejemplo para el formato on demand.",
      },
    ],
  },
  {
    id: "candela",
    title: "Candela Hits",
    host: "Mariana Pérez",
    blurb: "La semana en diez temas. Por qué pegó, quién lo pidió y cuál ya está para salir del ranking.",
    image: "/media/shows/vinyl.jpg",
    episodes: [
      {
        id: "candela-40",
        title: "La semana del bajo",
        duration: "28 min",
        date: "2026-11-24",
        summary:
          "Tres temas se pelean el primer lugar y ninguno es nuevo de verdad. Conversación de ejemplo, todavía sin episodio grabado.",
      },
      {
        id: "candela-39",
        title: "Lo que sonó en la cola",
        duration: "18 min",
        date: "2026-11-17",
        summary: "Mariana compara el chart con lo que la gente tararea comprando pan. Guion de muestra.",
      },
    ],
  },
  {
    id: "cuatro",
    title: "Cuatro y ciudad",
    host: "Cheo Navarro",
    blurb: "Gaita, joropo y las canciones que no necesitan tendencia para quedarse.",
    image: "/media/shows/guitar.jpg",
    episodes: [
      {
        id: "cuatro-8",
        title: "Alma llanera no se disculpa",
        duration: "32 min",
        date: "2026-11-16",
        summary:
          "Por qué un joropo de 1914 sigue abriendo un domingo de radio. Episodio de ejemplo, audio por publicar.",
      },
      {
        id: "cuatro-7",
        title: "La tambora en un apartamento",
        duration: "26 min",
        date: "2026-11-02",
        summary: "Cómo se ensaya gaita cuando el vecino de abajo también es venezolano. Nota de muestra.",
      },
    ],
  },
  {
    id: "calle",
    title: "La calle de noche",
    host: "Diego Alvarado",
    blurb: "Urbano, demos y los temas que se prueban con el semáforo en rojo.",
    image: "/media/shows/nightclub.jpg",
    episodes: [
      {
        id: "calle-15",
        title: "El demo de las 2 a.m.",
        duration: "22 min",
        date: "2026-11-21",
        summary:
          "Un archivo de voz, un estribillo a medio terminar y la decisión de pasarlo o no al aire. Ejemplo, sin mp3.",
      },
      {
        id: "calle-14",
        title: "Costa y volumen",
        duration: "17 min",
        date: "2026-11-07",
        summary: "Barcelona, Puerto La Cruz y la regla de oro: si no suben el volumen, no entra. Texto de muestra.",
      },
    ],
  },
];
