// Clone a POC folder (default pocs/v2) into a new one with a different palette.
// Keeps structure, markup, Variants and animations; swaps only colour tokens
// and re-dithers the media into the new palette.
//
// bun .claude/skills/poc-palette/scripts/new-palette-poc.ts \
//   --out pocs/v3 --name "Reflective Olive LCD" \
//   --paper "#C4CFA1" --ink "#1F2417" --muted "#465134" --faint "#9AA777" --flash "#738253" \
//   [--from pocs/v2] [--force]

import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values: a } = parseArgs({
  options: {
    from: { type: "string", default: "pocs/v2" },
    out: { type: "string" },
    name: { type: "string" },
    paper: { type: "string" },
    ink: { type: "string" },
    muted: { type: "string" },
    faint: { type: "string" },
    flash: { type: "string" },
    force: { type: "boolean", default: false },
  },
});

const need = ["out", "name", "paper", "ink", "muted", "faint", "flash"] as const;
for (const k of need) if (!a[k]) throw new Error(`missing --${k}`);

type Rgb = [number, number, number];
const hex = (s: string): Rgb => {
  const m = /^#?([0-9a-f]{6})$/i.exec(s.trim());
  if (!m) throw new Error(`not a 6-digit hex colour: ${s}`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (c: Rgb) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

// WCAG relative luminance + contrast
const lin = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]: Rgb) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (x: Rgb, y: Rgb) => {
  const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
};

const tok = {
  paper: hex(a.paper!),
  ink: hex(a.ink!),
  muted: hex(a.muted!),
  faint: hex(a.faint!),
  flash: hex(a.flash!),
};

const root = process.cwd();
const src = resolve(root, a.from!);
const out = resolve(root, a.out!);
if (!existsSync(join(src, "base.css"))) throw new Error(`${a.from} has no base.css`);
if (existsSync(out)) {
  if (!a.force) throw new Error(`${a.out} exists (pass --force to overwrite)`);
  rmSync(out, { recursive: true });
}
cpSync(src, out, { recursive: true });

// ---- base.css: primitive ramp + semantic colour tokens --------------------
const ramp = Array.from({ length: 16 }, (_, i) => {
  const t = i / 15;
  return toHex(tok.paper.map((p, j) => p + (tok.ink[j] - p) * t) as Rgb);
});

const cssPath = join(out, "base.css");
let css = readFileSync(cssPath, "utf8");

const rampBlock =
  `  /* ${a.name}: 16-step ramp, Paper → Ink (linear sRGB mix) */\n` +
  ramp.map((h, i) => `  --ink-${i}: ${h};`).join("\n") +
  `\n\n  /* ${a.name}: the palette's own shades */\n` +
  Object.entries(tok)
    .map(([k, c]) => `  --palette-${k}: ${toHex(c)};`)
    .join("\n");

const rampRe = /  \/\* 16-step[^\n]*\n(?:  --ink-\d+: #[0-9a-f]{6};\n)+/i;
if (!rampRe.test(css)) throw new Error("could not find the --ink-N ramp in base.css");
css = css.replace(rampRe, rampBlock + "\n");

const sem: Record<string, string> = {
  "--color-paper": "paper",
  "--color-ink": "ink",
  "--color-ink-muted": "muted",
  "--color-ink-faint": "faint",
  "--color-flash": "flash",
};
for (const [name, key] of Object.entries(sem)) {
  const re = new RegExp(`(  ${name}: )var\\(--ink-\\d+\\);[^\\n]*`);
  if (!re.test(css)) throw new Error(`could not find ${name} in base.css`);
  const note = key === "muted" ? ` /* ${contrast(tok.muted, tok.paper).toFixed(1)}:1 on Paper */` : "";
  css = css.replace(re, `$1var(--palette-${key});${note}`);
}
css = css.replace(
  /^\/\* =+\n/,
  (m) => `${m}   ${a.out}: ${a.name} palette over ${a.from}. Breaks hard rule 1 (colour by Role) on purpose.\n`,
);
writeFileSync(cssPath, css);

// ---- index.html title ------------------------------------------------------
const htmlPath = join(out, "index.html");
const html = readFileSync(htmlPath, "utf8").replace(/\(POC [^)]*\)/, `(POC ${a.out}: ${a.name})`);
writeFileSync(htmlPath, html);

// ---- dither.ts: 4-shade palette, snapped to the given tokens ----------------
// Targets match the old ink-0/5/10/15 picks; each snaps to the nearest token by luminance.
const shades = Object.values(tok).filter((c) => c !== tok.paper && c !== tok.ink);
const snap = (target: Rgb) => shades.reduce((b, c) => (Math.abs(lum(c) - lum(target)) < Math.abs(lum(b) - lum(target)) ? c : b));
let mid1 = snap(hex(ramp[5]));
let mid2 = snap(hex(ramp[10]));
if (mid1 === mid2) {
  const rest = shades.filter((c) => c !== mid1);
  mid2 = rest.reduce((b, c) => (Math.abs(lum(c) - lum(hex(ramp[10]))) < Math.abs(lum(b) - lum(hex(ramp[10]))) ? c : b));
  if (lum(mid2) > lum(mid1)) [mid1, mid2] = [mid2, mid1];
}
const rgba = (c: Rgb, alpha: number) => `[0x${c.map((v) => v.toString(16).padStart(2, "0")).join(", 0x")}, ${alpha}]`;
const paletteSrc =
  `// ${a.name}: Paper (transparent), ${toHex(mid1)}, ${toHex(mid2)}, Ink.\n` +
  `type Rgba = [number, number, number, number];\nconst PALETTE: Rgba[] = [\n` +
  [rgba(tok.paper, 0), rgba(mid1, 255), rgba(mid2, 255), rgba(tok.ink, 255)].map((l) => `  ${l},`).join("\n") +
  `\n];`;

const ditherPath = join(out, "scripts", "dither.ts");
let dither = readFileSync(ditherPath, "utf8");
const palRe = /\/\/ 4-grey palette[^\n]*\ntype Rgba[^\n]*\nconst PALETTE: Rgba\[\] = \[[\s\S]*?\n\];/;
if (!palRe.test(dither)) throw new Error("could not find PALETTE in scripts/dither.ts");
// Light-on-dark palettes (CRT, phosphor): Ink is the bright tone, so the scene's
// "darkness" is flipped to keep images positive instead of a photo negative.
const lightOnDark = lum(tok.paper) < lum(tok.ink);
if (lightOnDark) {
  const darkRe = /const dark = clamp\(scene\(x \/ w, y \/ h\)\) \* levels;/;
  if (!darkRe.test(dither)) throw new Error("could not find the scene sample line in scripts/dither.ts");
  dither = dither.replace(
    darkRe,
    "// Light-on-dark palette: Ink is the bright tone, so flip the scene to keep images positive.\n      const dark = (1 - clamp(scene(x / w, y / h))) * levels;",
  );
}
dither = dither.replace(palRe, paletteSrc).replaceAll("pocs/v1/", `${a.out}/`).replaceAll("pocs/v2/", `${a.out}/`);
writeFileSync(ditherPath, dither);

const run = Bun.spawnSync(["bun", ditherPath], { stdout: "inherit", stderr: "inherit" });
if (run.exitCode !== 0) throw new Error("dither.ts failed");

// ---- report -----------------------------------------------------------------
const p = tok.paper;
console.log(`\n${a.out} ready (${a.name}). Contrast on Paper:`);
for (const k of ["ink", "muted", "flash", "faint"] as const) {
  const r = contrast(tok[k], p);
  const flag = k === "faint" ? "(decorative)" : r >= 4.5 ? "AA ok" : "BELOW AA 4.5:1";
  console.log(`  ${k.padEnd(6)} ${toHex(tok[k])}  ${r.toFixed(2)}:1  ${flag}`);
}
console.log(`Media shades: ${toHex(tok.paper)} (transparent), ${toHex(mid1)}, ${toHex(mid2)}, ${toHex(tok.ink)}`);
