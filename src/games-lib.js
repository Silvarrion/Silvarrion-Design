// Hilfsfunktionen für Spiel- und Rangdaten. Wird von scripts/build.mjs mit den Daten zu dist/games.js zusammengesetzt.
// Bildpfade sind relativ ("games/r6siege/logo.svg") – Apps hängen ihre Basis davor (assetUrl), z. B. "/games/…".

const norm = (s) => String(s ?? "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5 };

/** Spiel zu Slug (Central/Hub-Katalog), Key oder Name; null = unbekannt. */
export function findGame(slugOrName) {
  const q = norm(slugOrName);
  if (!q) return null;
  return GAMES.find((g) => g.key === slugOrName || g.slugs.some((s) => norm(s) === q) || g.names.some((n) => norm(n) === q) || norm(g.name) === q) ?? null;
}

/** Bild-URL mit Basis, z. B. assetUrl("/games", game.logo). null bleibt null. */
export const assetUrl = (base, path) => (path ? `${String(base).replace(/\/+$/, "")}/${path.replace(/^games\//, "")}` : null);

/** Alle wählbaren Ränge eines Spiels von niedrig nach hoch: { key, label, tier, division, order, color, icon }. */
export function rankOptions(gameOrSlug) {
  const g = typeof gameOrSlug === "string" ? findGame(gameOrSlug) : gameOrSlug;
  if (!g?.ranks) return [];
  const out = [];
  g.ranks.tiers.forEach((t, ti) => {
    const divs = t.divisions.length ? t.divisions : [null];
    divs.forEach((d, di) => {
      out.push({
        key: d ? `${t.key}-${String(d).toLowerCase()}` : t.key,
        label: d ? `${t.name} ${d}` : t.name,
        tier: t.key,
        division: d,
        order: ti * 10 + di,
        color: t.color,
        icon: (d && t.divisionIcons?.[d]) || t.icon || null,
      });
    });
  });
  return out;
}

/** Freitext-Rang („Gold III", „gold 3", „Plat", „Level 7", „lvl 10", „GC2") → Rang-Option oder null. */
export function parseRank(gameOrSlug, label) {
  const g = typeof gameOrSlug === "string" ? findGame(gameOrSlug) : gameOrSlug;
  if (!g?.ranks || !label) return null;
  let text = norm(label).replace(/^(faceit\s+)?(level|lvl|lv)\s*(\d+)$/, "level $3");
  if (g.key === "cs2" && /^\d+$/.test(text)) text = `level ${text}`;
  const tiers = g.ranks.tiers
    .map((t, ti) => ({ t, ti, names: [t.name, t.key.replace(/-/g, " "), ...(t.aliases ?? [])].map(norm) }))
    .sort((a, b) => Math.max(...b.names.map((n) => n.length)) - Math.max(...a.names.map((n) => n.length)));
  for (const { t, names } of tiers) {
    const hit = names.find((n) => text === n || text.startsWith(n + " ") || (/\d$/.test(n) ? false : text.startsWith(n) && /^\d/.test(text.slice(n.length))));
    if (!hit) continue;
    const rest = text.slice(hit.length).trim();
    const opts = rankOptions(g).filter((o) => o.tier === t.key);
    if (!t.divisions.length) return rest === "" ? opts[0] : null;
    if (rest === "") return opts[0];          // ohne Division: niedrigste Stufe des Rangs (für „ab Gold")
    const num = ROMAN[rest] ?? (/^\d+$/.test(rest) ? Number(rest) : null);
    if (num == null) return null;
    return opts.find((o) => (ROMAN[norm(o.division)] ?? Number(o.division)) === num) ?? null;
  }
  return null;
}

/** Vergleich zweier Ränge desselben Spiels (−1/0/1); unbekannt → null. */
export function compareRank(gameOrSlug, a, b) {
  const x = parseRank(gameOrSlug, a), y = parseRank(gameOrSlug, b);
  return x && y ? Math.sign(x.order - y.order) : null;
}

/** Hinweiszeilen für Rechtliches/Impressum: allgemeiner Hinweis + Markenzeile je Spiel, dessen Bilder genutzt werden. */
export function legalLines(onlyWithAssets = true) {
  const used = GAMES.filter((g) => !onlyWithAssets || g.logo || g.ranks?.tiers.some((t) => t.icon));
  return used.length ? [NOTICE, ...used.map((g) => g.trademark)] : [];
}
