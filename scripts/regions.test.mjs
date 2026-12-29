import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { REGIONS, REGION_KEYS, ABROAD, isRegion, regionLabel } from "../src/regions-lib.js";

// Kopie von esports-core-api app/domains/regions/catalog.json – bei Änderungen dort mitziehen.
const api = JSON.parse(readFileSync(new URL("./fixtures/regions-api.json", import.meta.url), "utf8"));

test("gleich wie die Stammliste der API", () => {
  assert.deepEqual(REGION_KEYS, api.regions.map((r) => r.key));
  for (const r of api.regions) assert.deepEqual(REGIONS[r.key], { de: r.de, en: r.en });
  assert.equal(ABROAD.key, api.abroad.key);
});

test("Namen und Prüfung", () => {
  assert.equal(regionLabel("kaernten"), "Kärnten");
  assert.equal(regionLabel("kaernten", "en"), "Carinthia");
  assert.equal(regionLabel("ausland", "en"), "Abroad");
  assert.equal(regionLabel("bayern"), null);
  assert.equal(isRegion("ausland"), false);
  assert.equal(isRegion("tirol"), true);
});
