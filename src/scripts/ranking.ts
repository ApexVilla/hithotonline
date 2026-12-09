/** Pinta el ranking real que genera scripts/ranking.py en /data/ranking.json. */
import { placeholderCover } from "../lib/cover";

type Song = { title: string; artist: string; plays: number };
type Ranking = { since: number; songs: Song[]; artists: { name: string; plays: number }[] };

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", text = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

const times = (n: number) => `${n} ${n === 1 ? "vez" : "veces"}`;

function row(song: Song, index: number, max: number): HTMLLIElement {
  const item = el("li");
  const cover = el("img");
  cover.src = placeholderCover(song.title, song.artist);
  cover.alt = "";
  cover.width = 64;
  cover.height = 64;
  const info = el("div", "top-info");
  const bar = el("span", "top-bar");
  bar.style.setProperty("--fill", `${Math.round((song.plays / max) * 100)}%`);
  info.append(el("strong", "", song.title), el("p", "muted", `${song.artist} · sonó ${times(song.plays)}`), bar);
  const ask = el("a", "top-ask", "Pedirla");
  ask.href = `/contacto?cancion=${encodeURIComponent(song.title)}&artista=${encodeURIComponent(song.artist)}`;
  ask.setAttribute("aria-label", `Pedirla: ${song.title}, de ${song.artist}`);
  item.append(el("span", "top-num", String(index + 1)), cover, info, ask);
  return item;
}

export async function paintRanking(): Promise<void> {
  const lists = document.querySelectorAll<HTMLElement>("[data-ranking]");
  if (lists.length === 0) return;
  let data: Ranking;
  try {
    const res = await fetch("/data/ranking.json", { cache: "no-store" });
    if (!res.ok) return;
    data = (await res.json()) as Ranking;
  } catch {
    return;
  }
  if (!data.songs?.length) return;
  const max = data.songs[0].plays;
  lists.forEach((list) => {
    const limit = Number(list.dataset.ranking) || 20;
    list.replaceChildren(...data.songs.slice(0, limit).map((song, i) => row(song, i, max)));
  });
  document.querySelectorAll<HTMLElement>("[data-ranking-artists]").forEach((list) => {
    list.replaceChildren(...data.artists.map((a) => el("li", "", `${a.name} · ${times(a.plays)}`)));
  });
  const since = new Intl.DateTimeFormat("es-VE", { day: "numeric", month: "long", timeZone: "America/Caracas" })
    .format(data.since * 1000);
  document.querySelectorAll<HTMLElement>("[data-ranking-since]").forEach((node) => {
    node.textContent = `Se cuenta desde el ${since}.`;
  });
}
