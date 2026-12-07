/**
 * Builds the MojoOTT brand files, illustrations and processed photos.
 *   npm run assets
 * Source photos live outside the repo (hero photo from Pexels, posters from the owner's pool);
 * the script skips any step whose source file is missing, so the committed output stays usable.
 */
import sharp from 'sharp';
import { existsSync, readdirSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { green: '#0e7c66', deep: '#0a5c4c', amber: '#f2a31b', ink: '#14201c', bg: '#f4f7f5', line: '#cfdcd6', mint: '#dff1ec', white: '#ffffff', muted: '#566660' };
const FONT = 'Segoe UI, Arial, sans-serif';

/* ---------- Mark: green tile, white "M" built from a play triangle pair, amber dot ---------- */
const markInner = () => `
  <rect width="64" height="64" rx="14" fill="${C.green}"/>
  <path d="M13 47V19l19 17 19-17v28" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="32" cy="47" r="5" fill="${C.amber}"/>`;
const markSvg = (s = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64">${markInner()}</svg>`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="248" height="64" viewBox="0 0 248 64">
  ${markInner()}
  <text x="76" y="42" font-family="${FONT}" font-size="30" font-weight="800" fill="${C.ink}">Mojo</text>
  <text x="150" y="42" font-family="${FONT}" font-size="30" font-weight="800" fill="${C.green}">OTT</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const t = (x, y, text, size = 26, fill = C.ink, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${text}</text>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.bg}"/>
  <rect x="0" y="0" width="14" height="630" fill="${C.green}"/>
  <g transform="translate(80 70) scale(1.6)">${markInner()}</g>
  ${t(200, 135, 'MojoOTT', 66, C.ink, 800)}
  ${t(80, 270, 'The best IPTV subscription', 58, C.ink, 800)}
  ${t(80, 340, 'with 50,000+ channels in 4K', 58, C.green, 800)}
  ${t(80, 420, '200,000+ movies &amp; series · EPG guide · free trial', 28, C.muted, 500)}
  ${t(80, 462, 'USA · Canada · Europe · 24/7 WhatsApp support', 28, C.muted, 500)}
  <rect x="80" y="496" width="270" height="56" rx="10" fill="${C.green}"/>
  ${t(215, 532, 'Plans from $35', 26, '#fff', 700, 'middle')}
  <g transform="translate(760 150)">
    <rect width="380" height="250" rx="14" fill="#fff" stroke="${C.line}" stroke-width="3"/>
    <rect x="16" y="16" width="348" height="190" rx="8" fill="${C.deep}"/>
    <circle cx="190" cy="111" r="38" fill="${C.amber}"/>
    <path d="M178 90l34 21-34 21z" fill="${C.ink}"/>
    <rect x="16" y="220" width="200" height="10" rx="5" fill="${C.line}"/>
  </g>
</svg>`;

const frame = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="${C.bg}"/>${inner}</svg>`;
const tv = (x, y, w, h, inner = '') => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="14" fill="#fff" stroke="${C.deep}" stroke-width="6"/><rect x="14" y="14" width="${w - 28}" height="${h - 28}" rx="6" fill="${C.mint}"/>${inner}</g>`;
const tiles = (x, y, cols, rows, tw, th, gap = 12) => Array.from({ length: cols * rows }, (_, i) => `<rect x="${x + (i % cols) * (tw + gap)}" y="${y + Math.floor(i / cols) * (th + gap)}" width="${tw}" height="${th}" rx="6" fill="${i % 5 === 0 ? C.green : '#ffffff'}" stroke="${C.line}" stroke-width="2"/>`).join('');
const play = (cx, cy, r = 34) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.amber}"/><path d="M${cx - r * 0.3} ${cy - r * 0.45}l${r * 0.8} ${r * 0.45}-${r * 0.8} ${r * 0.45}z" fill="${C.ink}"/>`;

const illustrations = {
  'sections/mj-three-screens': frame(`
    ${tv(110, 140, 640, 400, tiles(30, 30, 6, 4, 86, 70, 12))}
    <rect x="390" y="540" width="80" height="34" fill="${C.line}"/><rect x="320" y="574" width="220" height="14" rx="7" fill="${C.line}"/>
    ${tv(700, 320, 330, 230, play(165, 105, 36))}
    ${tv(990, 420, 140, 250, `<rect x="24" y="30" width="92" height="60" rx="4" fill="${C.green}"/><rect x="24" y="104" width="92" height="12" rx="6" fill="#fff"/>`)}
    <rect x="80" y="650" width="330" height="56" rx="10" fill="${C.green}"/>${t(245, 688, 'One login · up to 3 screens', 24, '#fff', 700, 'middle')}`),
  'sections/mj-world-map': frame(`
    <g transform="translate(600 380)">
      <circle r="260" fill="#fff" stroke="${C.deep}" stroke-width="6"/>
      <ellipse rx="260" ry="92" fill="none" stroke="${C.line}" stroke-width="3"/>
      <ellipse rx="105" ry="260" fill="none" stroke="${C.line}" stroke-width="3"/>
      <path d="M-260 0H260M0 -260V260" stroke="${C.line}" stroke-width="3"/>
      <circle cx="-150" cy="-80" r="16" fill="${C.green}"/><circle cx="-100" cy="-150" r="16" fill="${C.green}"/><circle cx="80" cy="-120" r="16" fill="${C.amber}"/>
      <path d="M-150 -80 C -60 -220 20 -200 80 -120" fill="none" stroke="${C.amber}" stroke-width="4" stroke-dasharray="10 10"/>
    </g>
    ${t(120, 130, 'USA', 36, C.ink, 800)}${t(120, 180, 'CANADA', 36, C.ink, 800)}${t(1080, 130, 'EUROPE', 36, C.ink, 800, 'end')}
    ${t(600, 740, 'Channels from every region, three home markets', 28, C.muted, 600, 'middle')}`),
  'sections/mj-device-row': frame(`
    ${tv(90, 200, 560, 350, tiles(26, 26, 5, 3, 90, 80, 12))}
    <rect x="330" y="550" width="80" height="30" fill="${C.line}"/><rect x="270" y="580" width="200" height="14" rx="7" fill="${C.line}"/>
    ${tv(690, 290, 300, 200, play(150, 88, 30))}
    ${tv(1030, 330, 110, 200, `<rect x="16" y="24" width="68" height="46" rx="4" fill="${C.green}"/><rect x="16" y="84" width="68" height="10" rx="5" fill="#fff"/>`)}
    ${t(600, 740, 'TV, stick, box, phone and laptop', 28, C.muted, 600, 'middle')}`),
  // blog: choosing a plan
  'blog/mj-cover-choose-plan': frame(`
    ${[['3 months', '$35', 0], ['6 months', '$49.99', 1], ['12 months', '$69.99', 2]].map(([m, p, i]) => `
      <g transform="translate(${130 + i * 320} ${180 + (2 - i) * 30})">
        <rect width="280" height="${400 - (2 - i) * 30}" rx="14" fill="#fff" stroke="${i === 2 ? C.green : C.line}" stroke-width="${i === 2 ? 6 : 3}"/>
        ${t(140, 90, m, 32, C.ink, 800, 'middle')}${t(140, 175, p, 54, i === 2 ? C.green : C.ink, 800, 'middle')}
        <rect x="40" y="215" width="200" height="12" rx="6" fill="${C.line}"/><rect x="40" y="241" width="150" height="12" rx="6" fill="${C.line}"/>
      </g>`).join('')}`),
  'blog/mj-fig-monthly-cost': frame(`
    ${t(80, 100, 'Monthly cost of one screen, by plan length', 38, C.ink, 800)}
    ${t(80, 146, 'Plan price divided by months', 24, C.muted, 400)}
    ${[['3 months · $35', 11.67], ['6 months · $49.99', 8.33], ['12 months · $69.99', 5.83]].map(([l, v], i) => `
      ${t(80, 270 + i * 160, l, 30, C.ink, 700)}<rect x="80" y="${290 + i * 160}" width="${v * 80}" height="56" rx="8" fill="${i === 2 ? C.green : C.line}"/>
      ${t(80 + v * 80 + 18, 328 + i * 160, '$' + v.toFixed(2) + ' per month', 28, C.ink, 800)}`).join('')}`),
  'blog/mj-fig-screens-needed': frame(`
    ${t(80, 100, 'Count the screens that run together at peak time', 38, C.ink, 800)}
    ${[['1 screen', 'Living alone, one TV', 0], ['2 screens', 'A couple, or TV plus phone', 1], ['3 screens', 'A family with a kids’ room', 2]].map(([a, b, i]) => `
      <g transform="translate(${100 + i * 340} 220)"><rect width="300" height="380" rx="14" fill="#fff" stroke="${C.line}" stroke-width="3"/>
      ${Array.from({ length: i + 1 }, (_, k) => `<rect x="${40 + k * 80}" y="50" width="64" height="44" rx="6" fill="${C.green}"/>`).join('')}
      ${t(150, 190, a, 36, C.ink, 800, 'middle')}${t(150, 240, b, 20, C.muted, 500, 'middle')}</g>`).join('')}`),
  // blog: fixing buffering
  'blog/mj-cover-fix-buffering': frame(`
    ${tv(200, 130, 800, 480, `<g transform="translate(386 226)"><circle r="92" fill="none" stroke="#fff" stroke-width="18"/><path d="M0 -92 A92 92 0 0 1 92 0" fill="none" stroke="${C.green}" stroke-width="18" stroke-linecap="round"/></g>`)}
    ${[0, 1, 2, 3].map((i) => `<rect x="${430 + i * 90}" y="${700 - i * 30}" width="60" height="${40 + i * 30}" rx="6" fill="${i === 3 ? C.green : C.line}"/>`).join('')}`),
  'blog/mj-fig-bandwidth': frame(`
    ${t(80, 100, 'Rough speed to keep free per screen', 38, C.ink, 800)}
    ${[['SD', 3], ['HD 720p', 5], ['Full HD', 8], ['4K', 25]].map(([l, v], i) => `
      ${t(80, 240 + i * 120, l, 30, C.ink, 700)}<rect x="260" y="${205 + i * 120}" width="${v * 28}" height="52" rx="8" fill="${i === 3 ? C.green : C.line}"/>
      ${t(260 + v * 28 + 16, 244 + i * 120, v + ' Mbps', 28, C.ink, 800)}`).join('')}`),
};

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/sections'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });
  await writeFile(out('public/brand/mojoott-mark.svg'), markSvg());
  await writeFile(out('public/brand/mojoott-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  const png = (s) => sharp(Buffer.from(markSvg(s))).resize(s, s).png().toBuffer();
  await writeFile(out('public/brand/mojoott-icon-192.png'), await png(192));
  await writeFile(out('public/brand/mojoott-icon-512.png'), await png(512));
  await writeFile(out('src/app/apple-icon.png'), await png(180));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(32) }, { size: 48, buf: await png(48) }]));
  await sharp(Buffer.from(og)).png().toFile(out('public/og/mojoott-share.png'));
  for (const [name, svg] of Object.entries(illustrations)) {
    await sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images', `${name}.webp`));
  }
  console.log('brand + illustrations done');
}
main();
