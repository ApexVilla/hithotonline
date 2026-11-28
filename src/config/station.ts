/**
 * HitHotOnline — identidad, señal y color.
 * Cambia este archivo y reconstruye. El nombre, el dominio, el stream,
 * WhatsApp, las redes y la paleta salen de aquí.
 */
export const station = {
  name: "HitHotOnline",
  shortName: "HitHot",
  /** Cómo se parte el wordmark. `heat` lleva el degradado. */
  wordmark: {
    plain: "Hit",
    heat: "Hot",
    suffix: "Online",
  },
  tagline: "Los hits más calientes, de Venezuela pal mundo",
  description:
    "La señal digital de los hits para Venezuela y la diáspora. Salsa, gaita, merengue, reggaetón, joropo y pop latino, en vivo desde Caracas.",
  domain: "hithotonline.com",
  url: "https://hithotonline.com",
  email: "hola@hithotonline.com",
  locale: "es-VE",
  timezone: "America/Caracas",
  timezoneLabel: "VET · UTC−4",
  /**
   * Stream público de demostración (Icecast, SomaFM PopTron).
   * Cámbialo por la señal licenciada de la emisora antes de salir al aire.
   * Si el servidor nuevo no manda Access-Control-Allow-Origin, pon `cors: false`
   * para que el audio no se quede mudo al dibujar el visualizador.
   */
  stream: {
    url: "https://ice5.somafm.com/poptron-128-mp3",
    fallbackUrl: "https://ice4.somafm.com/poptron-128-mp3",
    cors: true,
    /** "somafm" | "icecast" | "none" */
    metadataFormat: "somafm" as "somafm" | "icecast" | "none",
    metadataUrl: "https://somafm.com/songs/poptron.json",
    /** Busca carátula en iTunes cuando el stream no trae imagen. */
    artwork: "itunes" as "itunes" | "none",
  },
  /** Solo dígitos, con código de país. Placeholder: cámbialo. */
  whatsapp: "584120000000",
  whatsappDisplay: "+58 412-000-0000",
  socials: {
    instagram: "https://instagram.com/hithotonline",
    tiktok: "https://www.tiktok.com/@hithotonline",
    x: "https://x.com/hithotonline",
    youtube: "https://youtube.com/@hithotonline",
    facebook: "https://facebook.com/hithotonline",
  },
  cities: [
    { name: "Caracas", note: "Desde el Ávila" },
    { name: "Maracaibo", note: "Con la tambora" },
    { name: "Valencia", note: "En la buena" },
    { name: "Barquisimeto", note: "Arpa y contratiempo" },
    { name: "Bogotá", note: "Al otro lado" },
    { name: "Madrid", note: "La maleta y la gaita" },
    { name: "Miami", note: "El calor no se negocia" },
    { name: "Santiago", note: "Playlist de invierno" },
    { name: "Lima", note: "La arepa y el hit" },
    { name: "São Paulo", note: "El volumen arriba" },
  ],
  colors: {
    bg: "#100c0a",
    elev: "#1b1411",
    soft: "#2a1d17",
    ink: "#f6f0e8",
    muted: "#cbbfb3",
    heat: "#ff4d2e",
    gold: "#f0c36a",
    lagoon: "#3ddec8",
    line: "rgba(246, 240, 232, 0.14)",
  },
} as const;

export type Station = typeof station;
