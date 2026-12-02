// Build-time Dithered media for the POC (CLAUDE.md hard rule 6).
// Draws procedural greyscale scenes, then reduces each to 4 Ink greys with an
// 8x8 Bayer ordered dither and writes RGBA PNGs to pocs/v1/media/.
// The lightest grey is written as transparent so Paper and Grain show through.
//
// Run: bun pocs/v1/scripts/dither.ts

import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(import.meta.dir, "..", "media");

// 4-grey palette, picked from the 16-step Ink ramp (base.css): ink-0 (transparent), ink-5, ink-10, ink-15.
type Rgba = [number, number, number, number];
const PALETTE: Rgba[] = [
  [0xed, 0xeb, 0xe6, 0],
  [0xa4, 0xa2, 0x9f, 255],
  [0x5a, 0x5a, 0x58, 255],
  [0x11, 0x11, 0x11, 255],
];

// 1-bit palette (Variant B "Device"): Paper (transparent) and Ink only.
const PALETTE_1BIT: Rgba[] = [PALETTE[0], PALETTE[3]];

const BAYER8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
];

// Scene: (u, v) in 0..1 → darkness 0 (Paper) .. 1 (full Ink)
type Scene = (u: number, v: number) => number;

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

// ---- scenes ----------------------------------------------------------------

const sphere = (cx: number, cy: number, r: number, aspect: number): Scene => (u, v) => {
  const dx = (u - cx) * aspect, dy = v - cy;
  const d = Math.hypot(dx, dy);
  const floor = 0.12 + 0.55 * smooth(0.55, 1, v);
  const shadow = Math.hypot((u - cx - 0.06) * aspect * 0.6, (v - cy - r * 1.05) * 2.4) < r * 0.9 ? 0.85 : 0;
  if (d > r) return Math.max(v > cy + r * 0.7 ? floor : 0.06 + 0.1 * v, shadow * smooth(cy + r * 0.6, cy + r, v));
  const nz = Math.sqrt(1 - (d / r) ** 2);
  const light = clamp((-dx / r) * 0.5 + (-dy / r) * 0.6 + nz * 0.6);
  return 1 - 0.95 * light;
};

const dunes: Scene = (u, v) => {
  let dark = 0.05 + 0.2 * (1 - v);
  for (let i = 0; i < 4; i++) {
    const h = 0.45 + i * 0.13 + 0.06 * Math.sin(u * (5 + i * 2) + i * 1.7);
    if (v > h) dark = 0.25 + i * 0.22 + 0.15 * (v - h);
  }
  const sun = Math.hypot((u - 0.72) * 1.3, v - 0.3) < 0.09 ? 0 : -1;
  return sun === 0 ? 0 : clamp(dark);
};

const device: Scene = (u, v) => {
  const inPhone = u > 0.36 && u < 0.64 && v > 0.08 && v < 0.98;
  const bg = 0.15 + 0.35 * u;
  if (!inPhone) return bg;
  const inScreen = u > 0.38 && u < 0.62 && v > 0.12 && v < 0.94;
  if (!inScreen) return 1;
  if (v < 0.3) return 0.55 + 0.3 * (u - 0.38) * 4;
  const row = Math.floor((v - 0.34) / 0.1);
  const inRow = (v - 0.34) % 0.1 < 0.06 && v > 0.34;
  if (inRow && u < 0.4 + 0.08 + (row % 3) * 0.04) return 0.9;
  if (inRow && u < 0.58 && u > 0.5) return 0.35;
  return 0.02;
};

const blocks: Scene = (u, v) => {
  const cols = [0.1, 0.28, 0.44, 0.63, 0.8];
  const tops = [0.35, 0.18, 0.42, 0.25, 0.5];
  for (let i = 0; i < cols.length; i++) {
    const w = 0.14;
    if (u > cols[i] && u < cols[i] + w && v > tops[i]) {
      const side = (u - cols[i]) / w;
      const windowed = Math.floor(v * 30) % 3 === 0 && Math.floor(side * 8) % 2 === 0;
      return windowed ? 0.15 : 0.4 + 0.5 * side;
    }
  }
  return 0.05 + 0.25 * v;
};

const rings: Scene = (u, v) => {
  const d = Math.hypot((u - 0.5) * 1.33, v - 0.5);
  const band = 0.5 + 0.5 * Math.sin(d * 48);
  return clamp(band * (1 - d * 1.4) + d * 0.3);
};

const waves: Scene = (u, v) => {
  const y = v + 0.05 * Math.sin(u * 9 + v * 4) + 0.03 * Math.sin(u * 23);
  const line = Math.abs(((y * 18) % 1) - 0.5) < 0.18 ? 1 : 0;
  return clamp(line * (0.3 + 0.7 * u) + 0.08);
};

const type: Scene = (u, v) => {
  // big letterform "M" made of strokes
  const x = (u - 0.2) / 0.6, y = (v - 0.18) / 0.64;
  if (x < 0 || x > 1 || y < 0 || y > 1) return 0.1 + 0.15 * v;
  const t = 0.16;
  const leg = x < t || x > 1 - t;
  const diag = Math.abs(y - (x < 0.5 ? x * 1.3 : (1 - x) * 1.3)) < t * 0.8 && y < 0.7;
  return leg || diag ? 0.95 - 0.4 * y : 0.1 + 0.15 * v;
};

const portrait: Scene = (u, v) => {
  const head = Math.hypot((u - 0.5) * 1.33, (v - 0.38) * 1.1) < 0.17;
  const body = Math.hypot((u - 0.5) * 0.9, v - 1.05) < 0.42;
  if (head || body) {
    const lx = clamp(0.5 + (0.5 - u) * 2);
    return 0.35 + 0.55 * (1 - lx) + (head ? 0 : 0.1);
  }
  return 0.08 + 0.3 * smooth(0, 1, u);
};

const chart: Scene = (u, v) => {
  const bars = 9;
  const i = Math.floor(u * bars);
  const h = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(i * 1.3 + 1)) * (i / bars + 0.3);
  const inBar = (u * bars) % 1 > 0.2 && (u * bars) % 1 < 0.8 && 1 - v < h;
  const grid = Math.abs(((v * 6) % 1) - 0.02) < 0.015;
  return inBar ? 0.45 + 0.5 * v : grid ? 0.5 : 0.04;
};

const IMAGES: Record<string, { w: number; h: number; scene: Scene; palette?: Rgba[] }> = {
  hero: { w: 480, h: 360, scene: sphere(0.42, 0.44, 0.28, 1.33) },
  "hero-1bit": { w: 480, h: 360, scene: sphere(0.42, 0.44, 0.28, 1.33), palette: PALETTE_1BIT },
  "project-1": { w: 320, h: 240, scene: device },
  "project-2": { w: 320, h: 240, scene: dunes },
  "project-3": { w: 320, h: 240, scene: blocks },
  "project-4": { w: 320, h: 240, scene: type },
  "project-5": { w: 320, h: 240, scene: rings },
  "project-6": { w: 320, h: 240, scene: chart },
  "article-1": { w: 320, h: 200, scene: waves },
  "article-2": { w: 320, h: 200, scene: portrait },
  "article-3": { w: 320, h: 200, scene: sphere(0.6, 0.5, 0.3, 1.6) },
  "article-4": { w: 320, h: 200, scene: blocks },
};

// ---- dither + PNG -----------------------------------------------------------

function dither(w: number, h: number, scene: Scene, palette = PALETTE): Uint8Array {
  const levels = palette.length - 1;
  const rgba = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dark = clamp(scene(x / w, y / h)) * levels;
      const threshold = (BAYER8[(y % 8) * 8 + (x % 8)] + 0.5) / 64;
      const idx = Math.min(levels, Math.floor(dark) + (dark % 1 > threshold ? 1 : 0));
      rgba.set(palette[idx], (y * w + x) * 4);
    }
  }
  return rgba;
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  out.set(new TextEncoder().encode(type), 4);
  out.set(data, 8);
  view.setUint32(8 + data.length, Bun.hash.crc32(out.subarray(4, 8 + data.length)));
  return out;
}

function png(w: number, h: number, rgba: Uint8Array): Uint8Array {
  const ihdr = new Uint8Array(13);
  const v = new DataView(ihdr.buffer);
  v.setUint32(0, w);
  v.setUint32(4, h);
  ihdr.set([8, 6, 0, 0, 0], 8); // 8-bit RGBA
  const raw = new Uint8Array(h * (w * 4 + 1));
  for (let y = 0; y < h; y++) raw.set(rgba.subarray(y * w * 4, (y + 1) * w * 4), y * (w * 4 + 1) + 1);
  const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  const parts = [sig, chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", new Uint8Array())];
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) (out.set(p, o), (o += p.length));
  return out;
}

mkdirSync(OUT, { recursive: true });
for (const [name, { w, h, scene, palette }] of Object.entries(IMAGES)) {
  writeFileSync(join(OUT, `${name}.png`), png(w, h, dither(w, h, scene, palette)));
  console.log(`media/${name}.png  ${w}×${h}`);
}
