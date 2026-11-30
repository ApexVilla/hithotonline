import { mkdir, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const favicon = await readFile(resolve(root, "public/favicon.svg"));
await mkdir(resolve(root, "public/icons"), { recursive: true });

async function png(svg, file, size) {
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(resolve(root, file));
}

await png(favicon, "public/icons/icon-192.png", 192);
await png(favicon, "public/icons/icon-512.png", 512);
await png(favicon, "public/apple-touch-icon.png", 180);

const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#111111"/>
  <image href="data:image/svg+xml;base64,${favicon.toString("base64")}" x="64" y="64" width="384" height="384"/>
</svg>`;
await png(maskable, "public/icons/maskable-512.png", 512);

const og = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#111111"/>
  <rect x="0" y="0" width="14" height="630" fill="#e10600"/>
  <text x="80" y="280" fill="#ffffff" font-family="Liberation Sans, sans-serif" font-size="120" font-weight="700">HIT<tspan fill="#e10600">HOT</tspan></text>
  <text x="84" y="340" fill="#c8c2ba" font-family="Liberation Sans, sans-serif" font-size="28" letter-spacing="8">ONLINE</text>
  <text x="80" y="460" fill="#f4f1ec" font-family="Liberation Sans, sans-serif" font-size="32">Hits, salsa, gaita y urbano. En vivo desde Caracas.</text>
  <text x="80" y="530" fill="#e10600" font-family="Liberation Sans, sans-serif" font-size="24">hithotonline.com</text>
</svg>`;

await sharp(Buffer.from(og)).png().toFile(resolve(root, "public/og.png"));
console.log("iconos y og.png listos");
