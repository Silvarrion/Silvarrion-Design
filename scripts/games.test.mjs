// node --test scripts/  (nach npm run build)
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createGames } from "../dist/games.js";

// Beispiel = Katalog der esports-core-api (app/domains/games/catalog.json); logo/icon wie aus der API (URL oder null)
const sample = JSON.parse(readFileSync(new URL("./fixtures/games.sample.json", import.meta.url)));
const { games: GAMES, findGame, parseRank, rankOptions, compareRank, legalLines } = createGames(sample);

test("Spiel finden über Slug, Key, Name", () => {
  assert.equal(findGame("rainbow-six")?.key, "r6siege");
  assert.equal(findGame("Rainbow Six Siege X")?.key, "r6siege");
  assert.equal(findGame("cs2")?.key, "cs2");
  assert.equal(findGame("League of Legends")?.key, "lol");
  assert.equal(findGame("tetris"), null);
  assert.equal(findGame(""), null);
});

test("R6: 40 Ränge, Reihenfolge, Freitext", () => {
  const o = rankOptions("r6siege");
  assert.equal(o.length, 40);
  assert.equal(o[0].label, "Copper V");
  assert.equal(o.at(-1).label, "Champion I");
  assert.equal(parseRank("r6siege", "Gold III").label, "Gold III");
  assert.equal(parseRank("r6siege", "gold 3").label, "Gold III");
  assert.equal(parseRank("r6siege", "Plat 1").label, "Platinum I");
  assert.equal(parseRank("r6siege", "Gold").label, "Gold V");          // ohne Division: niedrigste
  assert.equal(parseRank("r6siege", "Gold VII"), null);
  assert.equal(parseRank("r6siege", "Legende"), null);
  assert.equal(compareRank("r6siege", "Gold I", "Platinum V"), -1);
  assert.equal(compareRank("r6siege", "Emerald II", "Emerald III"), 1);
});

test("CS2 FACEIT-Level", () => {
  assert.equal(parseRank("cs2", "Level 7").key, "level-7");
  assert.equal(parseRank("cs2", "lvl 10").key, "level-10");
  assert.equal(parseRank("cs2", "FACEIT Level 3").key, "level-3");
  assert.equal(parseRank("cs2", "8").key, "level-8");
  assert.equal(parseRank("cs2", "Challenger").key, "challenger");
  assert.equal(compareRank("cs2", "Level 10", "Level 9"), 1);
  assert.equal(parseRank("cs2", "Level 11"), null);
  assert.equal(parseRank("cs2", "FACEIT Level 8 · 1.850 Elo").key, "level-8");
  assert.equal(parseRank("r6siege", "Platin II").label, "Platinum II");
});

test("LoL, Valorant, Rocket League", () => {
  assert.equal(parseRank("lol", "Diamond II").label, "Diamond II");
  assert.equal(parseRank("lol", "GM").label, "Grandmaster");
  assert.equal(compareRank("lol", "Emerald I", "Diamond IV"), -1);
  assert.equal(parseRank("valorant", "Immortal 2").label, "Immortal 2");
  assert.equal(parseRank("valorant", "Radiant").label, "Radiant");
  assert.equal(parseRank("rocket-league", "GC2").label, "Grand Champion II");
  assert.equal(parseRank("rocket-league", "Champion III").label, "Champion III");   // nicht Grand Champion
  assert.equal(parseRank("rocket-league", "SSL").label, "Supersonic Legend");
  assert.equal(rankOptions("overwatch").length, 0);
  assert.equal(parseRank("overwatch", "Gold 1"), null);
});

test("Bilder und Rechtliches", () => {
  for (const g of GAMES) assert.ok(g.trademark && g.publisher);
  assert.deepEqual(legalLines(), []);                                   // ohne Bilder keine Markenzeilen
  assert.equal(legalLines(false).length, GAMES.length + 1);
  const withLogo = createGames({ ...sample, games: sample.games.map((g) => g.key === "r6siege"
    ? { ...g, logo: "https://assets.silvarrion.at/games/r6siege/logo.1a2b3c4d.svg",
        ranks: { ...g.ranks, tiers: g.ranks.tiers.map((t) => t.key === "gold" ? { ...t, icon: "https://a/gold.png", divisionIcons: { III: "https://a/gold-iii.png" } } : t) } }
    : g) });
  assert.equal(withLogo.legalLines().length, 2);
  assert.equal(withLogo.parseRank("r6siege", "Gold III").icon, "https://a/gold-iii.png");
  assert.equal(withLogo.parseRank("r6siege", "Gold II").icon, "https://a/gold.png");
  assert.equal(withLogo.parseRank("r6siege", "Silver II").icon, null);
});

test("Spielfarben", () => {
  const g = createGames(sample);
  assert.equal(g.gameColor("rainbow-six"), "#facc15");
  assert.equal(g.gameColor("Overwatch 2"), "#fbbf24");
  assert.equal(g.gameColor("fortnite"), null);
  const bad = createGames({ ...sample, games: sample.games.map((x) => ({ ...x, color: "red; background:url(x)" })) });
  assert.equal(bad.gameColor("cs2"), null);                           // nur #rrggbb, nie beliebiges CSS
});

test("leerer oder fehlender Katalog", () => {
  const empty = createGames(null);
  assert.equal(empty.findGame("cs2"), null);
  assert.equal(empty.gameColor("cs2"), null);
  assert.deepEqual(empty.rankOptions("cs2"), []);
  assert.equal(empty.parseRank("cs2", "Level 5"), null);
});

test("Einzelfunktionen mit Spiel-Objekt", async () => {
  const lib = await import("../dist/games.js");
  const r6 = sample.games.find((g) => g.key === "r6siege");
  assert.equal(lib.rankOptions(r6).length, 40);
  assert.equal(lib.parseRank(r6, "Gold III").label, "Gold III");
  assert.equal(lib.compareRank(r6, "Gold I", "Platinum V"), -1);
  assert.deepEqual(lib.rankOptions(null), []);
  assert.equal(lib.parseRank("r6siege", "Gold"), null);          // Slug ohne Katalog geht hier nicht
});
