import { useEffect, useRef, useState } from "react";
import { station } from "../config/station";
import { placeholderCover } from "../lib/cover";

type Status = "idle" | "loading" | "playing" | "paused" | "error";

type Track = {
  title: string;
  artist: string;
  album: string;
  art: string;
  playedAt?: number;
};

const fallback: Track = {
  title: station.name,
  artist: "Dale play y entra en vivo",
  album: "",
  art: placeholderCover(station.name, "En vivo"),
};

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" ? (value as Record<string, unknown>) : null;
}

function sample(arr: Uint8Array, count: number): number[] {
  const out: number[] = [];
  const start = 2;
  const end = Math.max(start + 1, Math.min(arr.length - 1, 70));
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(start + ((end - start) * i) / count);
    out.push((arr[idx] ?? 0) / 255);
  }
  return out;
}

function paint(canvas: HTMLCanvasElement, bins: number[] | null, playing: boolean, reduced: boolean): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const nextW = Math.floor(width * dpr);
  const nextH = Math.floor(height * dpr);
  if (canvas.width !== nextW || canvas.height !== nextH) {
    canvas.width = nextW;
    canvas.height = nextH;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const count = 28;
  const gap = 3;
  const barW = Math.max(2, (width - gap * (count - 1)) / count);
  const t = performance.now() / 1000;
  for (let i = 0; i < count; i++) {
    let level = 0.08;
    if (playing && reduced) level = 0.28 + (i % 5) * 0.08;
    else if (playing && bins) level = 0.08 + (bins[i] ?? 0) * 0.92;
    else if (playing) {
      level = 0.16 + 0.74 * Math.abs(Math.sin(t * 2.1 + i * 0.48) * Math.cos(t * 0.7 + i * 0.31));
    }
    const h = Math.max(2, level * height);
    const x = i * (barW + gap);
    const y = height - h;
    ctx.fillStyle = playing ? "#e10600" : "rgba(255,255,255,0.28)";
    ctx.fillRect(x, y, barW, h);
  }
}

/** Las barras del logo suben y bajan con la música; en pausa vuelven a su forma. */
function paintLogo(bins: number[] | null, moving: boolean): void {
  const t = performance.now() / 1000;
  document.querySelectorAll<SVGRectElement>(".logo-bar").forEach((bar, i) => {
    if (!moving) {
      bar.style.transform = "";
      return;
    }
    const slot = i % 4;
    // Cada barra escucha una zona: de los graves (izquierda) a los agudos (derecha).
    const level = bins
      ? Math.min(1, (bins[[1, 6, 12, 19][slot]] ?? 0) * [0.95, 1.05, 1.2, 1.45][slot])
      : Math.abs(Math.sin(t * (2.3 + slot * 0.7) + slot * 1.4));
    const height = 4 + level * 24;
    bar.style.transform = `scaleY(${(height / bar.height.baseVal.value).toFixed(3)})`;
  });
}

function ago(unix?: number): string {
  if (!unix) return "";
  const diff = Date.now() - unix * 1000;
  if (diff < 0 && diff > -120000) return "ahora";
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "ahora";
  if (mins < 60) return `hace ${mins} min`;
  const hours = Math.round(mins / 60);
  return hours < 36 ? `hace ${hours} h` : "";
}

async function artworkFor(artist: string, title: string, provided?: string): Promise<string> {
  if (provided) return provided;
  if (station.stream.artwork !== "itunes") return placeholderCover(title, artist);
  const key = `${artist}::${title}`;
  const cached = artCache.get(key);
  if (cached) return cached;
  try {
    const query = encodeURIComponent(`${artist} ${title}`.slice(0, 140));
    const res = await fetch(`https://itunes.apple.com/search?term=${query}&entity=song&limit=1`);
    if (!res.ok) return placeholderCover(title, artist);
    const data: unknown = await res.json();
    const results = asRecord(data)?.results;
    const first = Array.isArray(results) ? asRecord(results[0]) : null;
    const raw = first?.artworkUrl100;
    const art = typeof raw === "string" ? raw.replace("100x100bb", "600x600bb") : placeholderCover(title, artist);
    artCache.set(key, art);
    return art;
  } catch {
    return placeholderCover(title, artist);
  }
}

const artCache = new Map<string, string>();

async function readMetadata(): Promise<{ current: Track; recent: Track[]; live?: string } | null> {
  if (station.stream.metadataFormat === "none" || !station.stream.metadataUrl) return null;
  const res = await fetch(station.stream.metadataUrl);
  if (!res.ok) return null;
  const data: unknown = await res.json();
  if (station.stream.metadataFormat === "azuracast") {
    const root = asRecord(data);
    const liveInfo = asRecord(root?.live);
    const live = liveInfo?.is_live === true ? String(liveInfo.streamer_name || station.name) : "";
    const toTrack = async (entry: unknown): Promise<Track | null> => {
      const row = asRecord(entry);
      const song = asRecord(row?.song);
      if (!song) return null;
      const title = String(song.title || song.text || "En vivo");
      const artist = String(song.artist || station.name);
      const album = String(song.album ?? "");
      const rawArt = typeof song.art === "string" && !song.art.includes("generic_song") ? song.art : undefined;
      const art = await artworkFor(artist, title, rawArt);
      const playedAt = Number(row?.played_at);
      return { title, artist, album, art, playedAt: Number.isFinite(playedAt) && playedAt > 0 ? playedAt : undefined };
    };
    if (root?.is_online === false) return null;
    const current = await toTrack(root?.now_playing);
    if (!current) return null;
    const history = Array.isArray(root?.song_history) ? root.song_history.slice(0, 5) : [];
    const recent = (await Promise.all(history.map(toTrack))).filter((item): item is Track => item !== null);
    return { current, recent, live };
  }
  if (station.stream.metadataFormat === "somafm") {
    const songs = asRecord(data)?.songs;
    if (!Array.isArray(songs) || songs.length === 0) return null;
    const mapped = await Promise.all(
      songs.slice(0, 6).map(async (item) => {
        const song = asRecord(item);
        const title = String(song?.title ?? "En vivo");
        const artist = String(song?.artist ?? station.name);
        const album = String(song?.album ?? "");
        const rawArt = song?.albumart ?? song?.albumArt;
        const art = await artworkFor(artist, title, typeof rawArt === "string" && rawArt ? rawArt : undefined);
        const playedAt = Number(song?.date);
        return { title, artist, album, art, playedAt: Number.isFinite(playedAt) ? playedAt : undefined };
      }),
    );
    return { current: mapped[0], recent: mapped.slice(1) };
  }
  const stats = asRecord(data)?.icestats;
  const source = asRecord(stats)?.source;
  const item = Array.isArray(source) ? asRecord(source[0]) : asRecord(source);
  const rawTitle = item?.title ?? item?.yp_currently_playing;
  if (typeof rawTitle !== "string" || !rawTitle.trim()) return null;
  const [artistPart, ...rest] = rawTitle.split(" - ");
  const artist = rest.length ? artistPart.trim() : station.name;
  const title = rest.length ? rest.join(" - ").trim() : rawTitle.trim();
  const art = await artworkFor(artist, title);
  return { current: { title, artist, album: "", art }, recent: [] };
}

const labels: Record<Status, string> = {
  idle: "Listo",
  loading: "Conectando",
  playing: "En vivo",
  paused: "En pausa",
  error: "Sin señal",
};

export default function Player() {
  const barRef = useRef<HTMLCanvasElement>(null);
  const sheetRef = useRef<HTMLCanvasElement>(null);
  const tried = useRef(false);
  const heard = useRef(false);
  const statusRef = useRef<Status>("idle");
  const [status, setStatus] = useState<Status>("idle");
  statusRef.current = status;
  const [expanded, setExpanded] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [track, setTrack] = useState<Track>(fallback);
  const [recent, setRecent] = useState<Track[]>([]);
  /** Nombre del locutor al micrófono; "" si suena la música programada; null si aún no se sabe. */
  const [live, setLive] = useState<string | null>(null);

  useEffect(() => {
    const audio = window.__hithotAudio;
    if (!audio) return;
    setVolume(audio.volume);
    // Si la señal en vivo se corta, vuelve a conectar sola (hasta 8 intentos).
    let tries = 0;
    let timer: number | undefined;
    const cancel = () => {
      window.clearTimeout(timer);
      timer = undefined;
    };
    const schedule = (wait = Math.min(1000 * 2 ** tries, 15000)) => {
      if (timer !== undefined) return;
      if (tries >= 8) {
        setStatus("error");
        return;
      }
      timer = window.setTimeout(() => {
        timer = undefined;
        tries += 1;
        setStatus("loading");
        audio.src = freshUrl();
        audio.play().catch(() => schedule());
      }, wait);
    };
    const onPlaying = () => {
      cancel();
      tries = 0;
      tried.current = false;
      heard.current = true;
      setStatus("playing");
    };
    const onPause = () => {
      // Una caída también dispara "pause": solo se cancela si la pausa es del oyente.
      if (!audio.ended && !audio.error) cancel();
      if (heard.current) setStatus("paused");
    };
    const onWaiting = () => {
      if (audio.paused) return;
      setStatus("loading");
      if (heard.current) schedule(10000);
    };
    const onEnded = () => {
      if (heard.current) schedule(1000);
    };
    const onError = () => {
      if (!audio.getAttribute("src")) return;
      if (heard.current) schedule();
      else void failover();
    };
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("error", onError);
    audio.addEventListener("ended", onEnded);
    if (!audio.paused && audio.currentTime > 0) {
      heard.current = true;
      setStatus("playing");
    }
    if ("mediaSession" in navigator) {
      navigator.mediaSession.setActionHandler("play", () => {
        void start(station.stream.url);
      });
      navigator.mediaSession.setActionHandler("pause", () => audio.pause());
    }
    return () => {
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("ended", onEnded);
      cancel();
    };
    // failover and start are stable enough for the session; listeners bind once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let stop = false;
    const pull = async () => {
      try {
        const next = await readMetadata();
        if (!stop && next) {
          setTrack(next.current);
          setRecent(next.recent);
          setLive(next.live ?? "");
        }
      } catch {
        /* la señal sigue aunque falle la carátula */
      }
    };
    void pull();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void pull();
    }, 15000);
    return () => {
      stop = true;
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const loop = () => {
      const audio = window.__hithotAudio;
      const playing = Boolean(audio && !audio.paused);
      let bins: number[] | null = null;
      const analyser = window.__hithotAnalyser;
      if (analyser && playing) {
        const arr = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(arr);
        const max = arr.reduce((peak, value) => Math.max(peak, value), 0);
        if (max > 4) bins = sample(arr, 28);
      }
      paintLogo(bins, playing && !reduced);
      if (barRef.current) paint(barRef.current, bins, playing, reduced);
      if (sheetRef.current) paint(sheetRef.current, bins, playing, reduced);
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, [expanded]);

  useEffect(() => {
    const sync = () => {
      const playing = status === "playing" || status === "loading";
      document.querySelectorAll<HTMLElement>("[data-listen-label]").forEach((el) => {
        el.textContent = playing
          ? (el.dataset.playingLabel ?? "Oyendo en vivo")
          : (el.dataset.idleLabel ?? "Escuchar en vivo");
        el.closest("[data-listen]")?.classList.toggle("is-playing", playing);
      });
      document.querySelectorAll<HTMLElement>("[data-track-title]").forEach((el) => {
        el.textContent = track.title;
      });
      document.querySelectorAll<HTMLElement>("[data-track-artist]").forEach((el) => {
        el.textContent = track.artist;
      });
      document.querySelectorAll<HTMLImageElement>("[data-track-art]").forEach((el) => {
        if (el.getAttribute("src") !== track.art) el.src = track.art;
      });
      if (live !== null) {
        document.querySelectorAll<HTMLElement>("[data-onair-title]").forEach((el) => {
          el.textContent = live ? "En vivo" : "Música programada";
        });
        document.querySelectorAll<HTMLElement>("[data-onair-host]").forEach((el) => {
          el.textContent = live ? `con ${live}` : station.name;
        });
      }
      document.querySelectorAll<HTMLElement>("[data-recent]").forEach((list) => {
        list.replaceChildren(
          ...recent.slice(0, 4).map((item) => {
            const row = document.createElement("li");
            const name = document.createElement("span");
            name.textContent = `${item.title} · ${item.artist}`;
            const when = document.createElement("span");
            when.textContent = ago(item.playedAt);
            row.append(name, when);
            return row;
          }),
        );
      });
      if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: track.title,
          artist: track.artist,
          album: track.album || station.name,
          artwork: track.art.startsWith("http") ? [{ src: track.art, sizes: "600x600", type: "image/jpeg" }] : [],
        });
        navigator.mediaSession.playbackState = status === "playing" ? "playing" : "paused";
      }
    };
    sync();
    document.addEventListener("astro:page-load", sync);
    return () => document.removeEventListener("astro:page-load", sync);
  }, [status, track, recent, live]);

  /** Dirección nueva en cada reconexión, para que el navegador no reuse la cortada. */
  function freshUrl(): string {
    return `${station.stream.url}?r=${Date.now()}`;
  }

  async function start(url: string): Promise<void> {
    const audio = window.__hithotAudio;
    if (!audio) return;
    window.__hithotEnsureGraph?.();
    if (audio.getAttribute("src") !== url && !audio.src.endsWith(url)) audio.src = url;
    if (!audio.src) audio.src = url;
    setStatus("loading");
    await audio.play();
  }

  async function failover(): Promise<void> {
    const audio = window.__hithotAudio;
    if (!audio) return;
    if (!tried.current) {
      tried.current = true;
      try {
        await start(station.stream.fallbackUrl);
        return;
      } catch {
        /* sigue al estado de error */
      }
    }
    setStatus("error");
  }

  async function toggle(): Promise<void> {
    const audio = window.__hithotAudio;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    const broken = audio.ended || Boolean(audio.error) || statusRef.current === "error";
    const url = broken ? freshUrl() : audio.src || station.stream.url;
    if (statusRef.current === "error") tried.current = false;
    try {
      await start(url);
    } catch {
      await failover();
    }
  }

  function onVolume(value: number): void {
    const audio = window.__hithotAudio;
    if (!audio) return;
    const next = Math.min(1, Math.max(0, value));
    audio.volume = next;
    audio.muted = next === 0;
    setVolume(next);
    try {
      localStorage.setItem("hithot-volume", String(next));
    } catch {
      /* modo privado */
    }
  }

  const playLabel = status === "playing" || status === "loading" ? "Pausar la radio" : "Escuchar la radio en vivo";

  return (
    <section className="player" aria-label="Reproductor en vivo">
      {expanded && (
        <div className="player-sheet" id="player-sheet">
          <div className="sheet-top">
            <p className={`live-pill ${status}`}>{labels[status]}</p>
            <button type="button" className="icon-btn" onClick={() => setExpanded(false)}>
              Cerrar
            </button>
          </div>
          <img
            className="sheet-cover"
            src={track.art}
            alt=""
            width={320}
            height={320}
            onError={(event) => {
              event.currentTarget.src = placeholderCover(track.title, track.artist);
            }}
          />
          <canvas ref={sheetRef} className="viz" style={{ height: "4.5rem" }} aria-hidden="true" />
          <div>
            <h2 className="sheet-title">{track.title}</h2>
            <p className="muted">{track.artist}</p>
            {track.album ? <p className="muted">{track.album}</p> : null}
          </div>
          <label className="vol" style={{ display: "flex" }}>
            <span>Volumen</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              aria-label="Volumen"
              onChange={(event) => onVolume(Number(event.target.value))}
            />
          </label>
          {recent.length > 0 && (
            <div>
              <p className="kicker">Sonó hace un rato</p>
              <ul className="recent">
                {recent.map((item) => (
                  <li key={`${item.artist}-${item.title}`}>
                    <span>
                      <strong>{item.title}</strong> · {item.artist}
                    </span>
                    <span>{ago(item.playedAt)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      <div className="player-bar">
        <canvas ref={barRef} className="viz viz-bar" aria-hidden="true" />
        <div className="player-row">
          <button
            type="button"
            className="cover-btn"
            aria-label="Detalles del reproductor"
            aria-expanded={expanded}
            aria-controls="player-sheet"
            onClick={() => setExpanded((open) => !open)}
          >
            <img
              src={track.art}
              alt=""
              width={64}
              height={64}
              onError={(event) => {
                event.currentTarget.src = placeholderCover(track.title, track.artist);
              }}
            />
          </button>
          <div className="player-meta">
            <p className={`live-pill ${status}`}>{labels[status]}</p>
            {live ? <span className="player-live"> {live} en vivo</span> : null}
            <p className="player-title">{track.title}</p>
            <p className="player-artist">{track.artist}</p>
          </div>
          <button type="button" className={`arcade play-btn${status === "playing" || status === "loading" ? " is-playing" : ""}`} onClick={() => void toggle()} aria-label={playLabel}>
            {status === "playing" || status === "loading" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M8 5.5v13l11-6.5z" />
              </svg>
            )}
            <span>{status === "playing" || status === "loading" ? "Pausar" : "Escuchar"}</span>
          </button>
          <label className="vol vol-desktop">
            <span className="sr-only">Volumen</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              aria-label="Volumen"
              onChange={(event) => onVolume(Number(event.target.value))}
            />
          </label>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "playing" ? `Sonando: ${track.title}, ${track.artist}` : ""}
      </p>
    </section>
  );
}
