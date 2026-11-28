export function placeholderCover(title: string, artist: string): string {
  const seed = [...`${artist}|${title}`].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const hue = seed % 360;
  const initials = (artist || title)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
    <defs>
      <radialGradient id="g" cx="32%" cy="22%">
        <stop offset="0" stop-color="hsl(${hue} 92% 64%)"/>
        <stop offset="0.42" stop-color="hsl(${(hue + 28) % 360} 78% 40%)"/>
        <stop offset="1" stop-color="#140c0a"/>
      </radialGradient>
    </defs>
    <rect width="600" height="600" fill="url(#g)"/>
    <circle cx="300" cy="300" r="176" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="12"/>
    <circle cx="300" cy="300" r="118" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="8"/>
    <circle cx="300" cy="300" r="54" fill="#140c0a"/>
    <text x="300" y="318" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#fff6ec">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
