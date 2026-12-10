import sharp from "sharp";
import { fileURLToPath } from "node:url";

const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#F3F2EF"/>
  <line x1="900" y1="0" x2="900" y2="630" stroke="#151515" stroke-opacity="0.14"/>
  <circle cx="1060" cy="190" r="180" fill="#3857FF"/>
  <circle cx="1060" cy="190" r="230" fill="none" stroke="#151515" stroke-opacity="0.18"/>
  <circle cx="1060" cy="190" r="280" fill="none" stroke="#151515" stroke-opacity="0.08"/>
  <text x="56" y="88" fill="#151515" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" letter-spacing="3">SABLE / INDEPENDENT CREATIVE STUDIO</text>
  <text x="56" y="345" fill="#151515" font-family="Arial, Helvetica, sans-serif" font-size="152" font-weight="700" letter-spacing="-11">Sable</text>
  <text x="362" y="252" fill="#151515" font-family="Arial, Helvetica, sans-serif" font-size="22">®</text>
  <text x="58" y="438" fill="#151515" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="400" letter-spacing="-1.8">Ideas with weight.</text>
  <line x1="56" y1="512" x2="1144" y2="512" stroke="#151515" stroke-opacity="0.2"/>
  <text x="56" y="560" fill="#151515" fill-opacity="0.6" font-family="Arial, Helvetica, sans-serif" font-size="15" letter-spacing="2.4">AMSTERDAM / NEW YORK</text>
  <text x="1144" y="560" text-anchor="end" fill="#151515" fill-opacity="0.6" font-family="Arial, Helvetica, sans-serif" font-size="15" letter-spacing="2.4">SABLE.STUDIO</text>
  <rect x="56" y="586" width="12" height="12" fill="#3857FF"/>
</svg>`;

await sharp(Buffer.from(svg))
  .png()
  .toFile(fileURLToPath(new URL("../public/og.png", import.meta.url)));
console.log("✓ og.png created");
