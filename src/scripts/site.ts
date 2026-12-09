import { station } from "../config/station";
import { hosts } from "../data/hosts";
import { shows } from "../data/shows";
import { paintRanking } from "./ranking";
import { currentSlot, formatVet, nextUp, weekdayLong } from "../lib/on-air";

function paint(): void {
  const slot = currentSlot(shows);
  const host = hosts.find((item) => item.id === slot?.show.hostId);
  const upcoming = nextUp(shows);
  document.querySelectorAll<HTMLElement>("[data-clock]").forEach((el) => {
    el.textContent = formatVet();
  });
  document.querySelectorAll<HTMLElement>("[data-weekday]").forEach((el) => {
    el.textContent = weekdayLong();
  });
  if (slot) {
    document.querySelectorAll<HTMLElement>("[data-now-title]").forEach((el) => {
      el.textContent = slot.show.title;
    });
    document.querySelectorAll<HTMLElement>("[data-now-host]").forEach((el) => {
      el.textContent = host && host.id !== "cabina" ? `con ${host.name}` : station.name;
    });
    document.querySelectorAll<HTMLElement>("[data-now-blurb]").forEach((el) => {
      el.textContent = slot.show.blurb;
    });
    document.querySelectorAll<HTMLImageElement>("[data-now-photo]").forEach((el) => {
      const photo = slot.show.image;
      if (el.getAttribute("src") !== photo) {
        el.src = photo;
        el.alt = "";
      }
    });
  }
  if (upcoming) {
    document.querySelectorAll<HTMLElement>("[data-next-title]").forEach((el) => {
      el.textContent = upcoming.show.title;
    });
    document.querySelectorAll<HTMLElement>("[data-next-time]").forEach((el) => {
      el.textContent = upcoming.show.start;
    });
  }
  document.querySelectorAll<HTMLElement>("[data-live-key]").forEach((el) => {
    el.classList.toggle("is-live", el.getAttribute("data-live-key") === slot?.key);
  });
  document.querySelectorAll<HTMLElement>("[data-week]").forEach((week) => {
    const active = week.getAttribute("data-active");
    week.querySelectorAll<HTMLElement>("[data-pick-day]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-pick-day") === active ? "true" : "false");
    });
  });
}

function bindForm(): void {
  const form = document.querySelector<HTMLFormElement>("[data-saludo]");
  if (!form || form.dataset.bound === "1") return;
  form.dataset.bound = "1";
  const params = new URLSearchParams(location.search);
  const song = params.get("cancion");
  const artist = params.get("artista");
  if (song) {
    const input = form.querySelector<HTMLInputElement>('[name="cancion"]');
    if (input) input.value = artist ? `${song} — ${artist}` : song;
    const type = form.querySelector<HTMLSelectElement>('[name="tipo"]');
    if (type) type.value = "pedido";
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const nombre = String(data.get("nombre") ?? "").trim();
    const ciudad = String(data.get("ciudad") ?? "").trim();
    const mensaje = String(data.get("mensaje") ?? "").trim();
    const cancion = String(data.get("cancion") ?? "").trim();
    const tipo = String(data.get("tipo") ?? "saludo");
    const error = form.querySelector<HTMLElement>("[data-form-error]");
    const ok = form.querySelector<HTMLElement>("[data-form-ok]");
    if (nombre.length < 2 || ciudad.length < 2 || mensaje.length < 8) {
      error?.removeAttribute("hidden");
      ok?.setAttribute("hidden", "");
      return;
    }
    error?.setAttribute("hidden", "");
    const labels: Record<string, string> = {
      saludo: "Saludo",
      dedicatoria: "Dedicatoria",
      pedido: "Pedido de tema",
    };
    const lines = [
      `Hola ${form.dataset.brand ?? station.name}, les escribe ${nombre} desde ${ciudad}.`,
      `${labels[tipo] ?? "Mensaje"}: ${mensaje}`,
      cancion ? `Tema: ${cancion}` : "",
    ].filter(Boolean);
    const phone = form.dataset.whatsapp ?? station.whatsapp;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    ok?.removeAttribute("hidden");
  });
}

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const day = target.closest<HTMLElement>("[data-pick-day]");
  if (day) {
    const week = day.closest<HTMLElement>("[data-week]");
    const value = day.getAttribute("data-pick-day");
    if (week && value) {
      week.setAttribute("data-active", value);
      week.querySelectorAll<HTMLElement>("[data-pick-day]").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn === day ? "true" : "false");
      });
    }
  }

  const genre = target.closest<HTMLElement>("[data-pick-genre]");
  if (genre) {
    const root = genre.closest<HTMLElement>("[data-charts]");
    const value = genre.getAttribute("data-pick-genre");
    if (root && value) {
      root.setAttribute("data-genre", value);
      root.querySelectorAll<HTMLElement>("[data-pick-genre]").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn === genre ? "true" : "false");
      });
    }
  }

  const region = target.closest<HTMLElement>("[data-pick-region]");
  if (region) {
    const root = region.closest<HTMLElement>("[data-events]");
    const value = region.getAttribute("data-pick-region");
    if (root && value) {
      root.setAttribute("data-region", value);
      root.querySelectorAll<HTMLElement>("[data-pick-region]").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn === region ? "true" : "false");
      });
    }
  }

  const toggle = target.closest<HTMLElement>("[data-nav-toggle]");
  if (toggle) {
    const panel = document.querySelector<HTMLElement>("[data-nav-panel]");
    const willOpen = panel?.hasAttribute("hidden") ?? false;
    if (willOpen) panel?.removeAttribute("hidden");
    else panel?.setAttribute("hidden", "");
    toggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
  }

  if (target.closest("[data-nav-panel] a")) {
    document.querySelector("[data-nav-panel]")?.setAttribute("hidden", "");
    document.querySelector("[data-nav-toggle]")?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  document.querySelector("[data-nav-panel]")?.setAttribute("hidden", "");
  document.querySelector("[data-nav-toggle]")?.setAttribute("aria-expanded", "false");
});

function bindSliders(): void {
  document.querySelectorAll<HTMLElement>("[data-slider]").forEach((root) => {
    if (root.dataset.bound === "1") return;
    root.dataset.bound = "1";
    const slides = [...root.querySelectorAll<HTMLElement>("[data-slide]")];
    const dots = [...root.querySelectorAll<HTMLButtonElement>("[data-go]")];
    if (slides.length === 0) return;
    let index = 0;
    let timer = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = (next: number) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const on = i === index;
        slide.classList.toggle("is-on", on);
        slide.toggleAttribute("inert", !on);
        slide.setAttribute("aria-hidden", on ? "false" : "true");
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-current", i === index ? "true" : "false"));
    };
    const start = () => {
      window.clearInterval(timer);
      if (reduced || slides.length < 2) return;
      timer = window.setInterval(() => show(index + 1), 7000);
    };
    root.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const go = target.closest<HTMLElement>("[data-go]");
      if (go?.dataset.go) show(Number(go.dataset.go));
      if (target.closest("[data-prev]")) show(index - 1);
      if (target.closest("[data-next]")) show(index + 1);
      start();
    });
    root.addEventListener("mouseenter", () => window.clearInterval(timer));
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", () => window.clearInterval(timer));
    root.addEventListener("focusout", start);
    show(slides.findIndex((slide) => slide.classList.contains("is-on")) || 0);
    start();
  });
}

function boot(): void {
  paint();
  bindForm();
  bindSliders();
  void paintRanking();
}

boot();
document.addEventListener("astro:page-load", boot);
window.setInterval(paint, 20000);
window.setInterval(() => void paintRanking(), 120000);
