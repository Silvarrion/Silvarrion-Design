// Spiele & Ränge – reine Hilfsfunktionen, KEINE Daten. Quelle der Wahrheit ist die esports-core-api:
//   GET https://api.silvarrion.at/api/v1/public/games  → { version, notice, games: [...] }
// Bilder liegen zentral unter https://assets.silvarrion.at/… (Upload im Admin-Bereich); logo/icon sind absolute URLs oder null.
//
//   const games = createGames(await res.json());
//   games.findGame("rainbow-six"); games.parseRank("r6siege", "Gold III"); games.rankOptions("cs2");

const norm = (s) => String(s ?? "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5 };

export function createGames(catalog) {
  const GAMES = Array.isArray(catalog?.games) ? catalog.games : [];
  const NOTICE = typeof catalog?.notice === "string" ? catalog.notice : "";

  /** Spiel zu Slug (Central/Hub-Katalog), Key oder Name; null = unbekannt. */
  function findGame(slugOrName) {
    if (slugOrName && typeof slugOrName === "object") return slugOrName;
    const q = norm(slugOrName);
    if (!q) return null;
    return GAMES.find((g) => g.key === slugOrName || g.slug === slugOrName || (g.slugs ?? []).some((s) => norm(s) === q) || (g.names ?? []).some((n) => norm(n) === q) || norm(g.name) === q) ?? null;
  }

  /** Spielfarbe (#rrggbb) aus dem Katalog; null = unbekanntes Spiel oder keine Farbe → Akzentfarbe der App. */
  function gameColor(slugOrName) {
    const c = findGame(slugOrName)?.color;
    return typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c) ? c : null;
  }

  /** Alle Ränge eines Spiels von niedrig nach hoch: { key, label, tier, division, order, color, icon }. */
  function rankOptions(gameOrSlug) {
    const g = findGame(gameOrSlug);
    if (!g?.ranks) return [];
    const out = [];
    g.ranks.tiers.forEach((t, ti) => {
      const divs = t.divisions?.length ? t.divisions : [null];
      divs.forEach((d, di) => {
        out.push({
          key: d ? `${t.key}-${String(d).toLowerCase()}` : t.key,
          label: d ? `${t.name} ${d}` : t.name,
          tier: t.key,
          division: d,
          order: ti * 10 + di,
          color: t.color,
          icon: (d && t.divisionIcons?.[d]) || t.icon || null,
          // einfarbiges SVG (currentColor): als CSS-Maske in der Textfarbe zeichnen, nicht als <img>
          iconMono: !!((d && t.divisionIcons?.[d]) ? false : t.iconMono),
        });
      });
    });
    return out;
  }

  /** Freitext-Rang („Gold III", „gold 3", „Plat", „Level 7", „lvl 10", „GC2") → Rang oder null. */
  function parseRank(gameOrSlug, label) {
    const g = findGame(gameOrSlug);
    if (!g?.ranks || !label) return null;
    // „FACEIT Level 8 · 1.850 Elo“ (so liefert Esports Central Ränge) → nur der Teil vor „·“
    let text = norm(String(label).split("·")[0]).replace(/^(faceit\s+)?(level|lvl|lv)\s*(\d+)$/, "level $3");
    if (g.key === "cs2" && /^\d+$/.test(text)) text = `level ${text}`;
    const tiers = g.ranks.tiers
      .map((t) => ({ t, names: [t.name, t.key.replace(/-/g, " "), ...(t.aliases ?? [])].map(norm) }))
      .sort((a, b) => Math.max(...b.names.map((n) => n.length)) - Math.max(...a.names.map((n) => n.length)));
    for (const { t, names } of tiers) {
      const hit = names.find((n) => text === n || text.startsWith(n + " ") || (!/\d$/.test(n) && text.startsWith(n) && /^\d/.test(text.slice(n.length))));
      if (!hit) continue;
      const rest = text.slice(hit.length).trim();
      const opts = rankOptions(g).filter((o) => o.tier === t.key);
      if (!t.divisions?.length) return rest === "" ? opts[0] : null;
      if (rest === "") return opts[0]; // ohne Division: niedrigste Stufe (für „ab Gold")
      const num = ROMAN[rest] ?? (/^\d+$/.test(rest) ? Number(rest) : null);
      if (num == null) return null;
      return opts.find((o) => (ROMAN[norm(o.division)] ?? Number(o.division)) === num) ?? null;
    }
    return null;
  }

  /** Vergleich zweier Ränge desselben Spiels (−1/0/1); unbekannt → null. */
  function compareRank(gameOrSlug, a, b) {
    const x = parseRank(gameOrSlug, a), y = parseRank(gameOrSlug, b);
    return x && y ? Math.sign(x.order - y.order) : null;
  }

  /** Hinweiszeilen für Rechtliches: allgemeiner Hinweis + Markenzeile je Spiel, dessen Bilder vorhanden sind. */
  function legalLines(onlyWithAssets = true) {
    const used = GAMES.filter((g) => !onlyWithAssets || g.logo || g.ranks?.tiers?.some((t) => t.icon));
    return used.length ? [NOTICE, ...used.map((g) => g.trademark)] : [];
  }

  return { games: GAMES, notice: NOTICE, findGame, gameColor, rankOptions, parseRank, compareRank, legalLines };
}

/** Standard-Adresse des Katalogs. */
export const GAMES_URL = "https://api.silvarrion.at/api/v1/public/games";

// Einzelfunktionen für ein bereits geladenes Spiel-Objekt (aus dem API-Katalog) – ohne Katalog nutzbar.
const single = (game) => (game && typeof game === "object" ? createGames({ games: [game] }) : null);
/** Ränge eines Spiel-Objekts von niedrig nach hoch. */
export const rankOptions = (game) => single(game)?.rankOptions(game) ?? [];
/** Freitext-Rang eines Spiel-Objekts → Rang oder null. */
export const parseRank = (game, label) => single(game)?.parseRank(game, label) ?? null;
/** Vergleich zweier Ränge eines Spiel-Objekts (−1/0/1); unbekannt → null. */
export const compareRank = (game, a, b) => single(game)?.compareRank(game, a, b) ?? null;
