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
  <rect width="512" height="512" fill="#100c0a"/>
  <image href="data:image/svg+xml;base64,${favicon.toString("base64")}" x="64" y="64" width="384" height="384"/>
</svg>`;
await png(maskable, "public/icons/maskable-512.png", 512);

const og = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="heat" x1="0" y1="1" x2="1" y2="0">
      <stop stop-color="#f0c36a"/>
      <stop offset="0.45" stop-color="#ff4d2e"/>
      <stop offset="1" stop-color="#ff2d6a"/>
    </linearGradient>
    <radialGradient id="glow" cx="80%" cy="15%" r="55%">
      <stop stop-color="#ff7a3c" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#ff7a3c" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#100c0a"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <path fill="#1c1411" d="M0 630V470c180-20 280-90 460-40 170 48 230-70 400-20 150 44 220 30 340 8v212z"/>
  <g fill="#f0c36a">
    <circle cx="96" cy="150" r="4"/><circle cx="132" cy="118" r="4"/><circle cx="176" cy="96" r="5"/>
    <circle cx="228" cy="86" r="5"/><circle cx="280" cy="86" r="5"/><circle cx="332" cy="96" r="5"/>
    <circle cx="376" cy="118" r="4"/><circle cx="412" cy="150" r="4"/>
  </g>
  <text x="80" y="300" fill="#f6f0e8" font-family="Inter, Liberation Sans, sans-serif" font-size="92" font-weight="700">Hit</text>
  <text x="250" y="300" fill="url(#heat)" font-family="Liberation Serif, serif" font-size="96" font-style="italic">Hot</text>
  <text x="84" y="360" fill="#cbbfb3" font-family="Inter, Liberation Sans, sans-serif" font-size="28" letter-spacing="10">ONLINE</text>
  <text x="80" y="450" fill="#f6f0e8" font-family="Inter, Liberation Sans, sans-serif" font-size="36">Los hits más calientes, de Venezuela pal mundo</text>
  <text x="80" y="520" fill="#3ddec8" font-family="Inter, Liberation Sans, sans-serif" font-size="24">hithotonline.com</text>
  <g>
    <rect x="80" y="390" width="36" height="4" fill="#f0c36a"/>
    <rect x="116" y="390" width="36" height="4" fill="#2f5fd0"/>
    <rect x="152" y="390" width="36" height="4" fill="#d23b3b"/>
  </g>
</svg>`;

await sharp(Buffer.from(og)).png().toFile(resolve(root, "public/og.png"));
console.log("iconos y og.png listos");
