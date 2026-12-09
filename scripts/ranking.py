#!/usr/bin/env python3
"""Arma el ranking con lo que de verdad suena en la radio (API pública de AzuraCast).

Uso (cron, cada 2 minutos): ranking.py <historial.json> <ranking.json>
Guarda 7 días de reproducciones; no trata datos de oyentes.
"""
import json, os, sys, time, urllib.request

API = "https://radio.hithotonline.com/api/nowplaying/hithotonline"
DAYS = 7
SKIP = ("prueba de señal", "hithot", "hit hot")


def read(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def write(path, data):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)
    os.chmod(tmp, 0o644)
    os.replace(tmp, path)


def collect(history, payload, now):
    entries = [payload.get("now_playing")] + list(payload.get("song_history") or [])
    for entry in entries:
        song = (entry or {}).get("song") or {}
        title = " ".join(str(song.get("title") or "").split())
        artist = " ".join(str(song.get("artist") or "").split())
        played = (entry or {}).get("played_at")
        if not title or not artist or not played:
            continue
        if any(word in title.lower() for word in SKIP):
            continue
        history["plays"][str(entry.get("sh_id") or played)] = [int(played), title[:120], artist[:120]]
    limit = now - DAYS * 86400
    history["plays"] = {k: v for k, v in history["plays"].items() if v[0] >= limit}
    history.setdefault("since", int(now))
    return history


def build(history, now):
    songs, artists = {}, {}
    for played, title, artist in sorted(history["plays"].values()):
        song = songs.setdefault((title.casefold(), artist.casefold()), {"title": title, "artist": artist, "plays": 0})
        song["plays"] += 1
        song["last"] = played
        name = artist
        for mark in (" FT ", " FEAT ", " Ft ", " ft ", " Feat ", " feat "):
            name = name.split(mark)[0]
        person = artists.setdefault(name.casefold(), {"name": name, "plays": 0})
        person["plays"] += 1
    top = sorted(songs.values(), key=lambda s: (-s["plays"], -s["last"]))[:20]
    names = sorted(artists.values(), key=lambda a: (-a["plays"], a["name"]))[:5]
    return {"updated": int(now), "since": history["since"], "days": DAYS, "songs": top, "artists": names}


def main():
    history_path, ranking_path = sys.argv[1], sys.argv[2]
    with urllib.request.urlopen(API, timeout=20) as response:
        payload = json.load(response)
    now = time.time()
    history = collect(read(history_path, {"plays": {}}), payload, now)
    write(history_path, history)
    write(ranking_path, build(history, now))


if __name__ == "__main__":
    main()
