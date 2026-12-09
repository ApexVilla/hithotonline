/**
 * HitHotOnline — identidad, señal y color.
 * Cambia este archivo y reconstruye. El nombre, el dominio, el stream,
 * WhatsApp, las redes y la paleta salen de aquí.
 */
export const station = {
  name: "HitHotOnline",
  shortName: "HitHot",
  /** Cómo se parte el wordmark. `heat` va en el rojo de la marca. */
  wordmark: {
    plain: "Hit",
    heat: "Hot",
    suffix: "Online",
  },
  tagline: "Radio online en vivo desde Ciudad Guayana",
  description:
    "Escucha HitHotOnline, radio online de Venezuela en vivo desde Ciudad Guayana: salsa, gaita, merengue, reggaetón, joropo y pop latino. Gratis y sin registro.",
  domain: "hithotonline.com",
  url: "https://hithotonline.com",
  email: "wladimircova41@gmail.com",
  salesEmail: "wladimircova41@gmail.com",
  locale: "es-VE",
  timezone: "America/Caracas",
  timezoneLabel: "VET · UTC−4",
  /**
   * Señal propia de la emisora: servidor AzuraCast en radio.hithotonline.com
   * (Icecast por HTTPS, con Access-Control-Allow-Origin). Sin terceros.
   */
  stream: {
    url: "https://radio.hithotonline.com/listen/hithotonline/radio.mp3",
    fallbackUrl: "https://radio.hithotonline.com/listen/hithotonline/radio.mp3",
    cors: true,
    /** "azuracast" | "somafm" | "icecast" | "none" */
    metadataFormat: "azuracast" as "azuracast" | "somafm" | "icecast" | "none",
    metadataUrl: "https://radio.hithotonline.com/api/nowplaying/hithotonline",
    /** "itunes" busca carátula en Apple; "none" usa la carátula propia. */
    artwork: "none" as "itunes" | "none",
  },
  /** Solo dígitos, con código de país. */
  whatsapp: "584148542470",
  whatsappDisplay: "+58 414-854-2470",
  legal: {
    titular: "Wladimir Cova",
    rif: "V-15185617-5",
    ciudad: "Ciudad Guayana",
    estado: "Bolívar",
    vigencia: "3 de diciembre de 2026",
  },
  /** Redes: aún no existen. Un campo vacío no se muestra. */
  socials: {
    instagram: "",
    tiktok: "",
    x: "",
    youtube: "",
    facebook: "",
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
    bg: "#f4f1ec",
    elev: "#ffffff",
    soft: "#e6e0d6",
    ink: "#141414",
    muted: "#5c564e",
    heat: "#e10600",
    gold: "#8a7340",
    lagoon: "#141414",
    line: "rgba(20, 20, 20, 0.12)",
    mast: "#111111",
  },
} as const;

export type Station = typeof station;
