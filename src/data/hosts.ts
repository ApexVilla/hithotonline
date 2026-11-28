import type { Host } from "../lib/types";

export const hosts: Host[] = [
  {
    id: "valentina",
    name: "Valentina Rivas",
    role: "Mañanas",
    city: "Caracas",
    show: "Amanecer Hit",
    slot: "Todos los días · 5:00 a 9:00",
    bio: "Arranca el día con la voz clara y los hits que te sacan de la cama. Caraqueña, cafecito en mano y cero pena para soltar un chiste antes de que salga el sol por el Ávila.",
  },
  {
    id: "mariana",
    name: "Mariana Pérez",
    role: "Ranking y pop",
    city: "Caracas",
    show: "El Ranking",
    slot: "Lunes a jueves, sábado y domingo · 18:00 a 21:00",
    bio: "Lleva la cuenta de lo que pega en la calle, en el celular y en la cola del mercado. Si un tema subió, ella lo dice primero y te explica por qué no lo puedes sacar de la cabeza.",
  },
  {
    id: "cayayo",
    name: "Carlos Mendoza",
    aka: "Cayayo",
    role: "Salsa y merengue",
    city: "Maracaibo",
    show: "Candela de mediodía",
    slot: "Todos los días · 12:00 a 15:00",
    bio: "Salsa brava y merengue para bailar aunque estés en la oficina. Maracucho de pura cepa: si no te paraste, dice que la canción no sirvió.",
  },
  {
    id: "diego",
    name: "Diego Alvarado",
    role: "Urbano",
    city: "Barcelona",
    show: "La Calle",
    slot: "Todos los días · 15:00 a 18:00",
    bio: "Reggaetón, dembow y lo que suena en la costa. De noche sube la temperatura del dial y deja la cabina abierta para los pedidos que llegan de Miami a São Paulo.",
  },
  {
    id: "andreina",
    name: "Andreína Solórzano",
    role: "Diáspora",
    city: "Valencia / Madrid",
    show: "Cartas de la diáspora",
    slot: "Todos los días · 23:00 a 1:00",
    bio: "Lee los saludos de quien está lejos y los deja cerquita. Vivió en Madrid, volvió con el acento intacto y la libreta llena de historias de aeropuerto.",
  },
  {
    id: "cheo",
    name: "José Luis Navarro",
    aka: "Cheo",
    role: "Gaita y joropo",
    city: "Barquisimeto",
    show: "Gaita y joropo",
    slot: "Sábado 9:00 · Domingo 9:00",
    bio: "Pone el cuatro, la tambora y el arpa en la programación sin pedir permiso. Los fines de semana, con él, diciembre puede empezar en cualquier mes.",
  },
  {
    id: "cabina",
    name: "La cabina",
    role: "Rotación",
    city: "Caracas",
    show: "Madrugada Hit",
    slot: "Todos los días · 1:00 a 5:00",
    bio: "Cuando la ciudad baja la voz, la señal sigue. Hits en rotación, sin relleno, para quien maneja de noche o cierra el turno al otro lado del mar.",
  },
];

export function hostById(id: string): Host | undefined {
  return hosts.find((host) => host.id === id);
}
