// Generates public/og.png (1200×630) — the default Open Graph / social share image.
// Run: node scripts/generate-og.mjs   (replace with a real photo collage once available)
import sharp from 'sharp';

const petal = (a) => `<path transform="rotate(${a} 0 0)" d="M0 0 C16 -22 14 -62 0 -92 C-14 -62 -16 -22 0 0Z" fill="#f2d9da" stroke="#d996af" stroke-width="1.2"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F8F5EC"/>
  <circle cx="1010" cy="140" r="210" fill="#C6D1B7" opacity=".55"/>
  <circle cx="160" cy="560" r="170" fill="#F2D9DA" opacity=".8"/>
  <g transform="translate(1010 150) scale(1.6)">${[0, 60, 120, 180, 240, 300].map(petal).join('')}<circle r="8" fill="#f3e9a8"/></g>
  <text x="90" y="250" font-family="Didot, 'Bodoni 72', Georgia, serif" font-size="36" letter-spacing="9" fill="#5C6B47">NAIL ARTISTRY BY AMY NGUYEN</text>
  <text x="80" y="420" font-family="Didot, 'Bodoni 72', Georgia, serif" font-size="190" fill="#46553C" letter-spacing="-4">AHY<tspan font-style="italic" font-weight="300">NAILS</tspan></text>
  <text x="90" y="510" font-family="Georgia, serif" font-style="italic" font-size="44" fill="#A4566F">Pretty little details, made just for you.</text>
  <path transform="translate(1000 420) scale(2)" d="M12 0C12.8 8 16 11.2 24 12 16 12.8 12.8 16 12 24 11.2 16 8 12.8 0 12 8 11.2 11.2 8 12 0Z" fill="#D996AF"/>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL('../public/og.png', import.meta.url).pathname);
console.log('wrote public/og.png');
