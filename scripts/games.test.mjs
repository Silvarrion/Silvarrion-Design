// node --test scripts/  (nach npm run build)
import test from "node:test";
import assert from "node:assert/strict";
import { GAMES, findGame, parseRank, rankOptions, compareRank, assetUrl, legalLines } from "../dist/games.js";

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

test("Bildpfade und Rechtliches", () => {
  assert.equal(assetUrl("/games/", "games/r6siege/logo.svg"), "/games/r6siege/logo.svg");
  assert.equal(assetUrl("https://esportscentral.gg/games", null), null);
  for (const g of GAMES) {
    assert.ok(g.trademark && g.publisher);
    assert.ok(g.logo === null || g.logo.startsWith(`games/${g.key}/`));
  }
  assert.ok(Array.isArray(legalLines()));
  assert.ok(legalLines(false).length === GAMES.length + 1);
});
