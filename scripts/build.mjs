// Erzeugt dist/ aus src/tokens.json, src/components.css und fonts/. Reines Node, keine Pakete.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = (f) => join(root, "src", f);
const dist = (f) => join(root, "dist", f);
const HEAD = "/* Silvarrion Design System – generiert aus src/tokens.json, nicht von Hand ändern */\n";

const t = JSON.parse(readFileSync(src("tokens.json"), "utf8"));
const themes = t.color.themes.map((x) => x.id);
const BASE = themes[0]; // central
const themed = [...t.color.tokens, ...t.shadow.tokens];
const scalars = ["spacing", "radius", "size", "line", "timing"].flatMap((k) => t[k].tokens);
const styles = t.type.groups.flatMap((g) => g.styles.map((s) => ({ ...s, family: g.family })));

// Wert eines Tokens für ein Theme: String gilt überall, fehlendes Theme = central.
const val = (tok, theme) => {
  const v = typeof tok.value === "string" ? tok.value : tok.value[theme] ?? tok.value[BASE];
  if (v === undefined || v === "") throw new Error(`Token ${tok.name} hat keinen Wert für ${theme}`);
  return v;
};
const byName = Object.fromEntries(themed.map((x) => [x.name, x]));
const color = (name, theme) => {
  if (!byName[name]) throw new Error(`Unbekanntes Token ${name}`);
  return val(byName[name], theme);
};

// Je Theme ein Block: Basis-Theme vollständig, andere nur abweichende Einträge.
const themeBlocks = (entries) =>
  themes
    .map((th) => {
      const sel = th === BASE ? `:root,\n[data-theme="${th}"]` : `[data-theme="${th}"]`;
      const lines = entries(th).filter(([k, v]) => th === BASE || v !== entries(BASE).find((e) => e[0] === k)[1]);
      return `${sel} {\n${lines.map(([k, v]) => `  --${k}: ${v};`).join("\n")}\n}\n`;
    })
    .join("\n");

const out = {};

// a) tokens.css
const fams = t.type.families;
out["tokens.css"] =
  HEAD +
  "\n" +
  themeBlocks((th) => themed.map((x) => [x.name, val(x, th)])) +
  "\n:root {\n" +
  scalars.map((x) => `  --${x.name}: ${x.value};`).join("\n") +
  "\n" +
  Object.keys(fams).map((f) => `  --font-${f}: ${fams[f]};`).join("\n") +
  "\n" +
  Object.keys(fams).map((f) => `  --hk-font-${f}: var(--font-${f});`).join("\n") +
  "\n}\n";

// b) components.css ohne Vorschau-Helfer und ohne den Google-Fonts-@import der Vorschau
const css = readFileSync(src("components.css"), "utf8");
const cut = css.indexOf("/* ---------- Vorschau-Helfer");
if (cut < 0) throw new Error("Block Vorschau-Helfer nicht gefunden");
out["components.css"] = HEAD + css.slice(0, cut).replace(/^@import url\("https:\/\/fonts\.googleapis\.com[^\n]*\n/, "").trimEnd() + "\n";

// c) fonts.css aus fonts/<familie>/<familie>-<subset>-<gewicht>-normal.woff2
const FAMILY = { "space-grotesk": "Space Grotesk", inter: "Inter", "jetbrains-mono": "JetBrains Mono" };
const RANGE = {
  latin: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
};
const faces = [];
for (const dir of readdirSync(join(root, "fonts")).sort()) {
  for (const file of readdirSync(join(root, "fonts", dir)).sort()) {
    const m = file.match(/^(.+)-(latin|latin-ext)-(\d+)-normal\.woff2$/);
    if (!m) continue;
    if (!FAMILY[dir]) throw new Error(`Unbekannte Schrift ${dir}`);
    faces.push(
      `@font-face {\n  font-family: "${FAMILY[dir]}";\n  font-style: normal;\n  font-weight: ${m[3]};\n  font-display: swap;\n  src: url("../fonts/${dir}/${file}") format("woff2");\n  unicode-range: ${RANGE[m[2]]};\n}\n`
    );
  }
}
out["fonts.css"] = HEAD + "\n" + faces.join("\n");

// d) shadcn.css – HSL-Tripel
const hsl = (hex) => {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`Kein Hex-Wert für shadcn: ${hex}`);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return `${Math.round(h) % 360} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};
const SHADCN = {
  background: "hk-canvas", foreground: "hk-ink",
  card: "hk-surface", "card-foreground": "hk-ink",
  popover: "hk-surface", "popover-foreground": "hk-ink",
  primary: "hk-halogen", "primary-foreground": "hk-contrast",
  secondary: "hk-surface-raised", "secondary-foreground": "hk-ink-muted",
  muted: "hk-surface-raised", "muted-foreground": "hk-ink-muted",
  accent: "hk-surface-raised", "accent-foreground": "hk-ink",
  destructive: "hk-danger", "destructive-foreground": "hk-contrast",
  border: "hk-hairline", input: "hk-hairline", ring: "hk-halogen",
};
const radiusLg = t.radius.tokens.find((x) => x.name === "hk-radius-lg").value;
out["shadcn.css"] =
  HEAD + "\n" + themeBlocks((th) => Object.entries(SHADCN).map(([k, n]) => [k, hsl(color(n, th))])) +
  `\n:root {\n  --radius: ${radiusLg};\n}\n`;

// e) tailwind-preset.js – nur theme.extend
const v = (n) => `var(--${n})`;
const sh = (n) => `hsl(var(--${n}))`;
const pick = (prefix, list, rename = (n) => n) =>
  Object.fromEntries(list.filter((x) => x.name.startsWith(prefix)).map((x) => [rename(x.name), v(x.name)]));
const sizeTok = t.size.tokens.concat(t.spacing.tokens);
const controlH = {
  "control-sm": v("hk-control-sm"), "control-md": v("hk-control-md"), "control-lg": v("hk-control-lg"),
  "control-compact": v("control-compact"), "min-touch": v("min-touch"),
};
for (const n of ["hk-control-sm", "hk-control-md", "hk-control-lg", "control-compact", "min-touch"])
  if (!sizeTok.some((x) => x.name === n)) throw new Error(`Token ${n} fehlt`);
const preset = {
  theme: {
    extend: {
      colors: {
        ...Object.fromEntries(t.color.tokens.map((x) => [x.name, v(x.name)])),
        border: sh("border"), input: sh("input"), ring: sh("ring"),
        background: sh("background"), foreground: sh("foreground"),
        ...Object.fromEntries(
          ["primary", "secondary", "muted", "accent", "destructive", "popover", "card"].map((k) => [
            k, { DEFAULT: sh(k), foreground: sh(`${k}-foreground`) },
          ])
        ),
      },
      fontFamily: Object.fromEntries(Object.keys(fams).map((f) => [f, v(`font-${f}`)])),
      borderRadius: Object.fromEntries(["sm", "md", "lg", "xl", "full"].map((k) => [`hk-${k}`, v(`hk-radius-${k}`)])),
      boxShadow: Object.fromEntries(t.shadow.tokens.map((x) => [x.name, v(x.name)])),
      spacing: {
        ...pick("hk-space-", t.spacing.tokens),
        "hk-gutter": v("hk-gutter"), "hk-rail": v("hk-rail"),
      },
      height: controlH,
      minHeight: controlH,
      transitionTimingFunction: pick("hk-ease-", t.timing.tokens, (n) => n.slice(8)),
      transitionDuration: pick("hk-duration-", t.timing.tokens, (n) => n.slice(12)),
      fontSize: Object.fromEntries(
        styles.map((s) => [
          s.name,
          [s.fontSize, { lineHeight: String(s.lineHeight), letterSpacing: s.letterSpacing ?? "0em", fontWeight: String(s.fontWeight) }],
        ])
      ),
    },
  },
};
out["tailwind-preset.js"] =
  HEAD.replace("/*", "//").replace(" */", "") + "/** @type {import('tailwindcss').Config} */\nexport default " + JSON.stringify(preset, null, 2) + ";\n";
out["tailwind-preset.d.ts"] =
  HEAD + 'import type { Config } from "tailwindcss";\ndeclare const preset: Partial<Config>;\nexport default preset;\n';

// f) tokens.ts für die Expo-App
const num = (s) => {
  const m = /^(-?[\d.]+)(rem|px|ms|em)?$/.exec(String(s).trim());
  if (!m) throw new Error(`Keine Zahl: ${s}`);
  const n = parseFloat(m[1]);
  return m[2] === "rem" ? n * 16 : n;
};
const bezier = (s) => {
  const m = /^cubic-bezier\(([^)]+)\)$/.exec(s);
  if (!m) throw new Error(`Kein cubic-bezier: ${s}`);
  return m[1].split(",").map(Number);
};
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const scalar = Object.fromEntries(scalars.map((x) => [x.name, x.value]));
const need = (n) => {
  if (scalar[n] === undefined) throw new Error(`Token ${n} fehlt`);
  return scalar[n];
};
const APP = {
  primary: "hk-halogen", primarySoft: "hk-primary-soft", onPrimary: "hk-contrast",
  secondary: "hk-surface-raised", onSecondary: "hk-ink", tertiary: "hk-info", neutral: "hk-ink-muted",
  surface: "hk-surface", surfaceRaised: "hk-surface-raised", surfaceBar: "hk-surface-bar",
  onSurface: "hk-ink", onSurfaceMuted: "hk-ink-muted", onSurfaceDim: "hk-ink-dim",
  background: "hk-canvas", border: "hk-hairline", borderStrong: "hk-hairline-strong", focus: "hk-halogen",
  error: "hk-danger", primaryHalo: "hk-halogen-soft", primaryGlow: "hk-halogen-glow",
  primaryGhost: "hk-halogen-ghost", tertiaryGhost: "hk-tertiary-ghost", scrim: "hk-scrim",
  qrInk: "qr-ink", qrPaper: "qr-paper", cardBandDefault: "brand-hub-cyan",
  statusActive: "status-active", statusPassive: "status-passive", statusHonorary: "status-honorary",
  statusPending: "status-pending", statusCancelled: "status-cancelled",
  cardSurface: "card-surface", cardHairline: "card-hairline", cardInk: "card-ink",
  cardSub: "card-sub", cardMuted: "card-muted", cardPhoto: "card-photo",
};
const ts = {
  themes: Object.fromEntries(themes.map((th) => [th, Object.fromEntries(Object.entries(APP).map(([k, n]) => [k, color(n, th)]))])),
  radius: Object.fromEntries(t.radius.tokens.map((x) => [x.name.replace("hk-radius-", ""), num(x.value)])),
  spacing: {
    ...Object.fromEntries(t.spacing.tokens.filter((x) => x.name.startsWith("hk-space-")).map((x) => [x.name.slice(9), num(x.value)])),
    gutter: num(need("hk-gutter")), container: num(need("hk-container")), rail: num(need("hk-rail")),
    rowHeight: num(need("row-height")), cardBand: num(need("card-band")),
  },
  control: {
    sm: num(need("hk-control-sm")), md: num(need("hk-control-md")), lg: num(need("hk-control-lg")),
    compact: num(need("control-compact")), minTouch: num(need("min-touch")),
  },
  icon: {
    sm: num(need("hk-icon-sm")), md: num(need("hk-icon-md")), lg: num(need("hk-icon-lg")),
    wellSm: num(need("hk-well-sm")), wellMd: num(need("hk-well-md")), stroke: num(need("hk-icon-stroke")),
  },
  border: Object.fromEntries(t.line.tokens.filter((x) => x.name.startsWith("hk-border-")).map((x) => [x.name.slice(10), num(x.value)])),
  motion: {
    easing: Object.fromEntries(t.timing.tokens.filter((x) => x.name.startsWith("hk-ease-")).map((x) => [x.name.slice(8), bezier(x.value)])),
    duration: Object.fromEntries(t.timing.tokens.filter((x) => x.name.startsWith("hk-duration-")).map((x) => [x.name.slice(12), num(x.value)])),
  },
  typography: Object.fromEntries(
    styles.map((s) => {
      const size = num(s.fontSize);
      return [camel(s.name), {
        family: s.family,
        fontSize: size,
        lineHeight: Math.round(s.lineHeight * size),
        letterSpacing: Math.round(num(s.letterSpacing ?? "0em") * size * 100) / 100,
        fontWeight: String(s.fontWeight),
      }];
    })
  ),
};
out["tokens.ts"] =
  HEAD +
  Object.entries(ts).map(([k, o]) => `export const ${k} = ${JSON.stringify(o, null, 2)} as const;\n`).join("\n") +
  "\nexport type ThemeName = keyof typeof themes;\nexport type ColorName = keyof (typeof themes)[ThemeName];\nexport type Theme = (typeof themes)[ThemeName];\n";

// Selbstprüfung: nichts Leeres oder Undefiniertes in der Ausgabe
for (const [f, s] of Object.entries(out)) {
  if (/undefined|NaN|:\s*;|null/.test(s)) throw new Error(`${f} enthält undefined/NaN/leere Werte`);
}

mkdirSync(join(root, "dist"), { recursive: true });
for (const [f, s] of Object.entries(out)) writeFileSync(dist(f), s);
copyFileSync(src("tokens.json"), dist("tokens.json"));
console.log("dist/:", [...Object.keys(out), "tokens.json"].join(", "));

// --- Spiele & Ränge (1.4.0): src/games.json + offizielle Dateien aus games/<key>/ → dist/games.json, dist/games.js, dist/games/
{
  const { existsSync, rmSync, statSync } = await import("node:fs");
  const data = JSON.parse(readFileSync(src("games.json"), "utf8"));
  const gdir = join(root, "games");
  const outDir = join(root, "dist", "games");
  rmSync(outDir, { recursive: true, force: true });
  const missing = [];
  const keys = new Set();
  const pick = (dir, names) => names.find((n) => existsSync(join(gdir, dir, n)) && statSync(join(gdir, dir, n)).size > 0) ?? null;
  const copy = (rel) => {
    mkdirSync(dirname(join(outDir, rel)), { recursive: true });
    copyFileSync(join(gdir, rel), join(outDir, rel));
    return `games/${rel}`;
  };
  for (const g of data.games) {
    if (keys.has(g.key)) throw new Error(`Spiel ${g.key} doppelt`);
    keys.add(g.key);
    for (const f of ["key", "name", "short", "publisher", "trademark", "source"]) if (!g[f]) throw new Error(`Spiel ${g.key}: ${f} fehlt`);
    const logo = pick(g.key, ["logo.svg", "logo.png", "logo.webp"]);
    g.logo = logo ? copy(`${g.key}/${logo}`) : null;
    if (!logo) missing.push(`${g.key}/logo.svg|png`);
    if (!g.ranks) continue;
    const tk = new Set();
    for (const t of g.ranks.tiers) {
      if (tk.has(t.key)) throw new Error(`${g.key}: Rang ${t.key} doppelt`);
      tk.add(t.key);
      if (!/^#[0-9A-F]{6}$/i.test(t.color)) throw new Error(`${g.key}/${t.key}: Farbe ungültig`);
      const icon = pick(`${g.key}/ranks`, [`${t.key}.svg`, `${t.key}.png`, `${t.key}.webp`]);
      t.icon = icon ? copy(`${g.key}/ranks/${icon}`) : null;
      if (!icon) missing.push(`${g.key}/ranks/${t.key}.png`);
      const divIcons = {};
      for (const d of t.divisions) {
        const base = `${t.key}-${d.toLowerCase()}`;
        const f = pick(`${g.key}/ranks`, [`${base}.svg`, `${base}.png`, `${base}.webp`]);
        if (f) divIcons[d] = copy(`${g.key}/ranks/${f}`);
      }
      if (Object.keys(divIcons).length) t.divisionIcons = divIcons;
    }
  }
  const lib = readFileSync(src("games-lib.js"), "utf8");
  writeFileSync(dist("games.json"), JSON.stringify(data, null, 2) + "\n");
  writeFileSync(dist("games.js"), `${HEAD}export const NOTICE = ${JSON.stringify(data.notice)};\nexport const GAMES = ${JSON.stringify(data.games, null, 2)};\n\n${lib}`);
  copyFileSync(src("games.d.ts"), dist("games.d.ts"));
  console.log(`dist/: games.json, games.js, games.d.ts – ${data.games.length} Spiele` + (missing.length ? `; noch ohne offizielle Datei (neutral): ${missing.length}` : ""));
  if (process.env.GAMES_VERBOSE) for (const m of missing) console.log("  fehlt:", m);
}
