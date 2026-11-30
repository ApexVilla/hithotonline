export type Tone = "hits" | "salsa" | "urbano" | "folclor" | "noche" | "talk";

export type Show = {
  id: string;
  title: string;
  hostId: string;
  days: number[];
  start: string;
  end: string;
  blurb: string;
  tone: Tone;
  priority: number;
  image: string;
};

export type Host = {
  id: string;
  name: string;
  aka?: string;
  role: string;
  city: string;
  show: string;
  slot: string;
  bio: string;
  photo: string;
};

export type Story = {
  slug: string;
  title: string;
  kicker: string;
  city: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
};

export type ChartMove = "up" | "down" | "same" | "new";

export type ChartSong = {
  rank: number;
  artist: string;
  title: string;
  genre: string;
  move: ChartMove;
  weeks: number;
  cover: string;
};

export type Episode = {
  id: string;
  title: string;
  duration: string;
  date: string;
  summary: string;
};

export type Podcast = {
  id: string;
  title: string;
  host: string;
  blurb: string;
  image: string;
  episodes: Episode[];
};

export type EventItem = {
  id: string;
  title: string;
  city: string;
  place: string;
  date: string;
  time: string;
  region: "ve" | "diaspora";
  blurb: string;
  image: string;
};
