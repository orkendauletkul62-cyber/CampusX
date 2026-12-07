// Generates PWA icons (192, 512, maskable 512) as PNGs with a
// gradient background and an "E" monogram + orbit motif.
// Pure Node — no external deps. Uses zlib deflate for PNG encoding.
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'public', 'icons');

// ---- PNG encoder ----
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  // raw scanlines with filter byte 0
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// ---- rendering helpers ----
function lerp(a, b, t) { return a + (b - a) * t; }

function buildIcon(size, { maskable = false } = {}) {
  const px = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  const radius = maskable ? size * 0.5 : size * 0.42; // maskable fills canvas

  // Colors
  const top = [18, 24, 60];    // deep indigo
  const bot = [90, 40, 130];   // violet
  const accent = [255, 198, 92]; // warm gold
  const letter = [255, 255, 255];

  const roundRectDist = (x, y) => {
    // signed distance to rounded square (SDF)
    const hw = radius;
    const qx = Math.abs(x - cx) - (hw - size * 0.08);
    const qy = Math.abs(y - cy) - (hw - size * 0.08);
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - size * 0.08;
  };

  // Orbit ellipse params
  const orbitRX = size * 0.32;
  const orbitRY = size * 0.13;
  const orbitRot = -0.5; // radians
  const cosR = Math.cos(orbitRot), sinR = Math.sin(orbitRot);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const t = y / size;
      const bgT = x / size;
      let r = lerp(top[0], bot[0], t);
      let g = lerp(top[1], bot[1], t);
      let b = lerp(top[2], bot[2], t);

      // subtle diagonal sheen
      const sheen = 0.12 * Math.max(0, 1 - Math.abs(bgT - 0.5) * 2);
      r += (accent[0] - r) * sheen * 0.35;
      g += (accent[1] - g) * sheen * 0.35;
      b += (accent[2] - b) * sheen * 0.35;

      // Rounded-square clip
      const sd = roundRectDist(x, y);
      if (sd > 0) {
        // fully transparent outside the rounded square
        px[i] = 0; px[i + 1] = 0; px[i + 2] = 0; px[i + 3] = 0;
        continue;
      }
      const edgeAA = Math.min(1, Math.max(0, -sd / (size * 0.02)));

      // Orbit ring
      const dx = x - cx, dy = y - cy;
      const rx = dx * cosR - dy * sinR;
      const ry = dx * sinR + dy * cosR;
      const orbitVal = (rx * rx) / (orbitRX * orbitRX) + (ry * ry) / (orbitRY * orbitRY);
      const ringW = size * 0.045;
      const ringDist = Math.abs(orbitVal - 1) * (orbitRX * orbitRY) / Math.hypot(orbitRX, orbitRY);
      if (ringDist < ringW) {
        const glow = 1 - ringDist / ringW;
        r = lerp(r, accent[0], glow * 0.9);
        g = lerp(g, accent[1], glow * 0.9);
        b = lerp(b, accent[2], glow * 0.9);
      }

      // "E" monogram (three horizontal bars + vertical stem)
      const stemW = size * 0.06;
      const stemX = cx - size * 0.11;
      const barH = size * 0.055;
      const barTopY = cy - size * 0.17;
      const barBotY = cy + size * 0.17;
      const barMidY = cy - size * 0.004;
      const barLen = size * 0.22;
      const inE =
        (Math.abs(x - stemX) < stemW && y > barTopY - barH && y < barBotY + barH) ||
        (Math.abs(y - barTopY) < barH / 2 && x > stemX - stemW && x < stemX + barLen) ||
        (Math.abs(y - barMidY) < barH / 2 && x > stemX - stemW && x < stemX + barLen * 0.8) ||
        (Math.abs(y - barBotY) < barH / 2 && x > stemX - stemW && x < stemX + barLen);
      if (inE) {
        r = lerp(r, letter[0], 0.96);
        g = lerp(g, letter[1], 0.96);
        b = lerp(b, letter[2], 0.96);
      }

      px[i] = Math.round(r);
      px[i + 1] = Math.round(g);
      px[i + 2] = Math.round(b);
      px[i + 3] = Math.round(255 * edgeAA);
    }
  }
  return encodePNG(size, size, px);
}

const icons = [
  { name: 'icon-192.png', size: 192, opts: {} },
  { name: 'icon-512.png', size: 512, opts: {} },
  { name: 'icon-maskable-512.png', size: 512, opts: { maskable: true } },
];

for (const { name, size, opts } of icons) {
  const buf = buildIcon(size, opts);
  writeFileSync(join(outDir, name), buf);
  console.log(`wrote ${name} (${buf.length} bytes)`);
}
console.log('icons done');
