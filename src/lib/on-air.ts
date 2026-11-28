import type { Show } from "./types";

export const TZ = "America/Caracas";

export const WEEK = [
  { id: 1, short: "Lun", long: "Lunes" },
  { id: 2, short: "Mar", long: "Martes" },
  { id: 3, short: "Mié", long: "Miércoles" },
  { id: 4, short: "Jue", long: "Jueves" },
  { id: 5, short: "Vie", long: "Viernes" },
  { id: 6, short: "Sáb", long: "Sábado" },
  { id: 0, short: "Dom", long: "Domingo" },
] as const;

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function toMin(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** El día radial arranca a las 5:00, no a medianoche. */
export function sortKey(start: string): number {
  return (toMin(start) - 5 * 60 + 1440) % 1440;
}

export function caracasParts(date = new Date()): { day: number; minutes: number } {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts = fmt.formatToParts(date);
  const pick = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  let hour = Number(pick("hour"));
  if (hour === 24) hour = 0;
  const minute = Number(pick("minute"));
  const day = WEEKDAY_INDEX[pick("weekday")] ?? 1;
  return { day, minutes: hour * 60 + minute };
}

export function showIsOn(show: Show, day: number, minutes: number): boolean {
  const start = toMin(show.start);
  const end = toMin(show.end);
  if (start === end) return false;
  if (start < end) return show.days.includes(day) && minutes >= start && minutes < end;
  if (minutes >= start) return show.days.includes(day);
  return minutes < end && show.days.includes((day + 6) % 7);
}

export type LiveSlot = { show: Show; day: number; key: string };

export function currentSlot(shows: Show[], date = new Date()): LiveSlot | null {
  const { day, minutes } = caracasParts(date);
  const matches = shows.filter((show) => showIsOn(show, day, minutes));
  matches.sort((a, b) => b.priority - a.priority);
  const show = matches[0];
  if (!show) return null;
  const start = toMin(show.start);
  const end = toMin(show.end);
  const slotDay = start > end && minutes < end ? (day + 6) % 7 : day;
  return { show, day: slotDay, key: `${show.id}-${slotDay}` };
}

export function showsForDay(shows: Show[], day: number): Show[] {
  const best = new Map<string, Show>();
  for (const show of shows) {
    if (!show.days.includes(day)) continue;
    const slot = `${show.start}-${show.end}`;
    const prev = best.get(slot);
    if (!prev || show.priority > prev.priority) best.set(slot, show);
  }
  return [...best.values()].sort((a, b) => sortKey(a.start) - sortKey(b.start));
}

export function grid(shows: Show[]): { start: string; end: string; cells: Record<number, Show> }[] {
  const slots = new Map<string, { start: string; end: string }>();
  for (const show of shows) slots.set(`${show.start}-${show.end}`, { start: show.start, end: show.end });
  return [...slots.values()]
    .sort((a, b) => sortKey(a.start) - sortKey(b.start))
    .map((slot) => {
      const cells: Record<number, Show> = {};
      for (const day of WEEK) {
        const options = shows.filter(
          (show) => show.start === slot.start && show.end === slot.end && show.days.includes(day.id),
        );
        options.sort((a, b) => b.priority - a.priority);
        if (options[0]) cells[day.id] = options[0];
      }
      return { ...slot, cells };
    });
}

export function formatVet(date = new Date()): string {
  return new Intl.DateTimeFormat("es-VE", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export function weekdayLong(date = new Date()): string {
  return new Intl.DateTimeFormat("es-VE", { timeZone: TZ, weekday: "long" }).format(date);
}

export function formatLongDate(iso: string): string {
  return new Intl.DateTimeFormat("es-VE", {
    timeZone: TZ,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function nextUp(shows: Show[], date = new Date()): { show: Show; day: number } | null {
  const { day, minutes } = caracasParts(date);
  let best: { show: Show; day: number; wait: number } | null = null;
  for (let add = 0; add < 2; add++) {
    const d = (day + add) % 7;
    for (const show of showsForDay(shows, d)) {
      const start = toMin(show.start);
      if (add === 0 && start <= minutes) continue;
      const wait = add === 0 ? start - minutes : 1440 - minutes + start;
      if (!best || wait < best.wait) best = { show, day: d, wait };
    }
  }
  return best ? { show: best.show, day: best.day } : null;
}
