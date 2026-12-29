// Regionen (österreichische Bundesländer) – Stand der Stammliste in der esports-core-api
// (GET /api/v1/public/regions, app/domains/regions/catalog.json). Schlüssel nie ändern:
// Sie stehen in organizations.region (Hub) und user_profiles/lfg_posts/lfg_alerts.region (Central).
// Ersetzt src/lib/regions.ts in Hub und Central.
export const REGIONS_URL = "https://api.silvarrion.at/api/v1/public/regions";
export const REGIONS = Object.freeze({
  "wien": {
    "de": "Wien",
    "en": "Vienna"
  },
  "niederoesterreich": {
    "de": "Niederösterreich",
    "en": "Lower Austria"
  },
  "oberoesterreich": {
    "de": "Oberösterreich",
    "en": "Upper Austria"
  },
  "steiermark": {
    "de": "Steiermark",
    "en": "Styria"
  },
  "kaernten": {
    "de": "Kärnten",
    "en": "Carinthia"
  },
  "salzburg": {
    "de": "Salzburg",
    "en": "Salzburg"
  },
  "tirol": {
    "de": "Tirol",
    "en": "Tyrol"
  },
  "vorarlberg": {
    "de": "Vorarlberg",
    "en": "Vorarlberg"
  },
  "burgenland": {
    "de": "Burgenland",
    "en": "Burgenland"
  }
});
export const ABROAD = Object.freeze({"key": "ausland", "de": "Ausland", "en": "Abroad"});
export const REGION_KEYS = Object.freeze(Object.keys(REGIONS));
export const isRegion = (v) => typeof v === "string" && Object.prototype.hasOwnProperty.call(REGIONS, v);
export const regionLabel = (key, locale = "de") => {
  const lang = locale === "en" ? "en" : "de";
  if (isRegion(key)) return REGIONS[key][lang];
  return key === ABROAD.key ? ABROAD[lang] : null;
};
