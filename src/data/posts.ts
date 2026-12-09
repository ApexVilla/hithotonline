/** Artículos del blog. Solo hechos comprobables de la emisora y de la música. */
export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
  cta: { href: string; label: string };
}

export const posts: Post[] = [
  {
    slug: "como-escuchar-radio-online-en-vivo",
    title: "Cómo escuchar radio online en vivo desde el celular o la computadora",
    description:
      "Escucha HitHotOnline en vivo en Android, iPhone o computadora, sin registro. Cómo dejarla en tu pantalla de inicio y cuántos datos consume.",
    date: "2026-12-09",
    image: "/media/shows/headphones.jpg",
    imageAlt: "Audífonos para escuchar la radio",
    sections: [
      {
        heading: "Escuchar desde el navegador",
        paragraphs: [
          "Entra en hithotonline.com y toca el botón rojo «Escuchar». La señal suena en el mismo navegador: no hace falta descargar una aplicación ni crear una cuenta.",
          "HitHotOnline transmite solo por internet, sin frecuencia FM, así que puedes oírla desde Ciudad Guayana o desde cualquier país con conexión.",
        ],
      },
      {
        heading: "Dejarla en la pantalla de inicio",
        paragraphs: [
          "En Android, abre el sitio en Chrome, toca el menú de tres puntos y elige «Agregar a la pantalla principal».",
          "En iPhone, abre el sitio en Safari, toca el botón de compartir y elige «Agregar a inicio». Quedará un ícono como el de cualquier aplicación.",
        ],
      },
      {
        heading: "Cuántos datos consume",
        paragraphs: [
          "La señal sale en MP3 a 192 kbps, unos 86 MB por hora de escucha. Si estás con datos móviles, tenlo en cuenta; con wifi no tienes que preocuparte.",
        ],
      },
    ],
    cta: { href: "/", label: "Escuchar la radio" },
  },
  {
    slug: "pedir-canciones-y-saludos-por-whatsapp",
    title: "Cómo pedir una canción o mandar saludos a la radio por WhatsApp",
    description:
      "Pide tu tema o manda una dedicatoria a HitHotOnline por WhatsApp desde Venezuela o desde el exterior, en pocos pasos.",
    date: "2026-12-09",
    image: "/media/shows/mic.jpg",
    imageAlt: "Micrófono de cabina de radio",
    sections: [
      {
        heading: "Desde la página de contacto",
        paragraphs: [
          "Escribe tu nombre, tu ciudad y el mensaje. Elige si es un saludo, una dedicatoria o un pedido de tema y, si quieres, agrega el artista y la canción.",
          "Al enviar se abre WhatsApp con el texto listo y tú decides si lo mandas. El sitio no guarda lo que escribes.",
        ],
      },
      {
        heading: "Si estás fuera de Venezuela",
        paragraphs: [
          "El número de la cabina es +58 414-854-2470. Guárdalo con el prefijo +58 y escribe desde donde estés.",
        ],
      },
    ],
    cta: { href: "/contacto", label: "Mandar un saludo" },
  },
  {
    slug: "gaita-zuliana-sonido-de-diciembre",
    title: "Gaita zuliana: el sonido de diciembre en Venezuela",
    description:
      "Qué es la gaita zuliana, qué instrumentos la forman y por qué suena en cada diciembre venezolano, dentro y fuera del país.",
    date: "2026-12-09",
    image: "/media/shows/drums.jpg",
    imageAlt: "Manos tocando un tambor",
    sections: [
      {
        heading: "Nació en el Zulia",
        paragraphs: [
          "La gaita zuliana es un género musical del estado Zulia que en Venezuela se asocia con la Navidad. Cada fin de año vuelve a las casas, a las parrandas y a la radio.",
        ],
      },
      {
        heading: "Los instrumentos que la distinguen",
        paragraphs: [
          "El conjunto tradicional se arma con cuatro, furro, tambora, charrasca y maracas. El furro es un tambor de fricción: suena al frotar la vara sujeta al cuero, y da ese bajo ronco que se reconoce enseguida.",
          "La charrasca es un cilindro metálico que se raspa, y el cuatro, una guitarra pequeña de cuatro cuerdas.",
        ],
      },
      {
        heading: "Pide tu gaita",
        paragraphs: [
          "En HitHotOnline la gaita comparte la señal con la salsa, el merengue y el joropo. Si hay una que te recuerda a tu casa, pídela por WhatsApp.",
        ],
      },
    ],
    cta: { href: "/contacto", label: "Pedir una gaita" },
  },
  {
    slug: "anunciar-negocio-en-radio-online",
    title: "Cómo anunciar tu negocio en una radio online en Venezuela",
    description:
      "Formatos de publicidad en HitHotOnline para negocios de Ciudad Guayana y de toda Venezuela, y cómo pedir una propuesta.",
    date: "2026-12-09",
    image: "/media/shows/studio.jpg",
    imageAlt: "Cabina de radio",
    sections: [
      {
        heading: "Formatos disponibles",
        paragraphs: [
          "Cuña grabada, mención en vivo, patrocinio de programa, marca en el reproductor, contenido de marca y cobertura de eventos o lanzamientos.",
        ],
      },
      {
        heading: "Qué tener a mano antes de escribir",
        paragraphs: [
          "Cuenta qué vendes, a quién quieres llegar, en qué fechas y con qué presupuesto aproximado. Con eso se arma una propuesta con formatos, salidas, horarios, valor total y forma de pago.",
          "No hay compromiso hasta que la apruebes por escrito, y el sitio no cobra ni pide datos de pago.",
        ],
      },
    ],
    cta: { href: "/patrocinios", label: "Ver patrocinios" },
  },
];
