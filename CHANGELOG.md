# Changelog

## 1.5.0 – 2026-12-29

- Neu: `silvarrion-design/regions` – die österreichischen Bundesländer (`REGIONS`, `REGION_KEYS`, `ABROAD`, `isRegion`, `regionLabel`) als gemeinsame Liste für Hub und Central (ersetzt `src/lib/regions.ts` in beiden Repos). Quelle ist die esports-core-api (`GET /api/v1/public/regions`); ein Test prüft, dass beide gleich sind.
- Spiele-Katalog Version 2: Typen um `slug`, `kind`, `platform`, `sortNo`, `active` und `roles` erweitert; `trademark`/`source` dürfen `null` sein. `findGame()` findet ein Spiel auch über `slug`.

## 1.4.3 – 2026-12-29

- Spielfarben zentral: Der Katalog liefert `color` (#rrggbb) je Spiel, `games.gameColor(slugOrName)` gibt sie geprüft zurück (`null` → Akzentfarbe der App). Damit haben Hub, Central, WordPress-Plugin und App dieselben Farben; eigene Farbtabellen nur noch als Rückfall, falls der Katalog nicht erreichbar ist.

## 1.4.2 – 2026-12-29

- Einfarbige Logos/Abzeichen: Der Katalog meldet `logoMono` bzw. `iconMono`, wenn ein SVG seine Farbe über `currentColor` bezieht. `rankOptions`/`parseRank` geben `iconMono` mit. Solche Bilder als CSS-Maske in der Textfarbe zeichnen (`mask: url(…) center / contain no-repeat; background-color: currentColor`) – als `<img>` würden sie schwarz.

## 1.4.1 – 2026-12-29

- Bereinigt die zwei unterschiedlichen 1.4.0-Stände: `silvarrion-design/games` enthält **keine Daten** mehr (kein `GAMES`/`NOTICE`, kein Bilder-Kopierskript). Spiele, Rangleitern und Bilder kommen aus der esports-core-api.
- Neben `createGames(katalog)` und `GAMES_URL` gibt es `rankOptions`, `parseRank`, `compareRank` direkt für ein Spiel-Objekt aus dem Katalog.

## 1.4.0 – 2026-12-29

- **Spiele & Ränge:** neuer Export `silvarrion-design/games` mit `createGames(katalog)` → `findGame`, `rankOptions`, `parseRank` („Gold III“, „lvl 10“, „GC2“ …), `compareRank`, `legalLines`. Damit gehen Filter wie „Rang ab Gold“.
- **Keine Daten im Paket:** Spiele, Rangleitern und Bilder kommen zentral aus der esports-core-api (`GET /api/v1/public/games`, Konstante `GAMES_URL`). Die offiziellen Logos/Abzeichen lädt der Betreiber im Admin-Bereich hoch; ausgeliefert werden sie von `assets.silvarrion.at`. `logo`/`icon` sind absolute URLs oder `null` (dann neutrale Darstellung).

## 1.3.1 – 2026-12-27

- README: neuer Abschnitt „UX-Gesetze“ (Jakob, Hick, Fitts, Von Restorff, Doherty, Miller, Goal-Gradient, Ästhetik-Benutzbarkeit, Höhepunkt-Ende) mit konkreten Regeln für Hub und Central. Keine Änderung an Tokens oder CSS.

## 1.3.0 – 2026-12-27

Regeln aus dem Designplan vom 27.12.2026, gelten für alle Produkte.

- **Bewegung in zwei Klassen:** neues Token `hk-duration-work` (200 ms). Radius-Morph, Füll-Effekt, Karten-Lift, Tabs und Checkboxen laufen standardmäßig mit 200 ms statt 400–800 ms. Die bisherige Signaturbewegung (600/800 ms) gibt es mit `.hk-motion-signature` auf `<body>` oder einem Container – für öffentliche Seiten und besondere Momente.
- **Hover nur mit Maus:** alle `:hover`-Regeln in `@media (hover: hover) and (pointer: fine)`. Am Handy bleibt nach dem Tippen kein Hover-Zustand mehr hängen.
- **Kleine Buttons mit 44px Trefferfläche:** `.hk-btn--sm` und `.hk-btn--sm.hk-btn--icon` bleiben sichtbar 38 px, haben aber einen durchsichtigen 3-px-Rand, der mitklickt; ein negativer Außenabstand hält das Layout gleich. Ringe liegen bei kleinen Buttons innen. Die bisherige Touch-Vergrößerung kleiner Icon-Buttons entfällt.
- `.hk-btn:active` drückt auf `scale(0.97)` (vorher 0.96).
- **Überschriften** (`h1`–`h6`, `.hk-display-*`, `.hk-headline`) mit `text-wrap: balance`, Fließtext bleibt `pretty`.
- **Feldbeschriftungen** (`.hk-field__label`) in normaler Schreibweise, 14 px, Farbe `hk-ink` statt Großbuchstaben in 12 px.
- **Tabellen:** Zahlen in `table`, `td`, `th` gleich breit (`tabular-nums`).
- README: Regeln für Bewegung, Hover, Überschriften, Formulare, Gruppenabstand, verschachtelte Ecken und Fluchtlinien.

## 1.2.0 – 2026-12-26

- **Badge-Stufen** für alle Produkte gleich: `tier-bronze` #C8834B, `tier-silver` #C9D0DA, `tier-gold` #E8B54A (wärmer als `caution`), `tier-platinum` #C7B8FF. Alle ab 4,9:1 auf jeder Fläche, aber nur für Rand, Icon und Stufen-Chip.
- Neue Klassen `.hk-badge` mit `--tier-*`-Varianten, `__icon`, `__tier`, `__title`, `__meta`, `__new`, `__progress` (Konzept: Badges & Erfolge in Esports Central).

## 1.1.0 – 2026-12-26

- **Hub:** `hk-ink-muted` von `#8A8A8A` auf `#949494`. Vorher nur 4,4:1 auf `hk-surface-raised`, jetzt ab 5,0:1 auf allen Flächen (auch `--muted-foreground` in `shadcn.css` und `tokens.ts`).
- **UI/UX-Regeln** im README (gilt für Hub, Central, App, Admin, federation, Plugin): Mindestschrift 12px, nur zwei Grau-Stufen, beschriftete Icon-Buttons, Zeilen-Aktionen, Tabs in der URL, Ladezustände, Tippfläche 44px.
- Neue Klassen in `components.css`: `.hk-row` + `.hk-row-actions` (auf Touch immer sichtbar, sonst bei Hover und Tastaturfokus), `.hk-skeleton` (pulsiert nur ohne „Bewegung reduzieren“), `.hk-touch-target` (44px auf Touch, auch für `.hk-btn--sm.hk-btn--icon`), `.hk-sr-only`.

## 1.0.0 – 2026-12-08

- Erste Version: Tokens (Themes central, hub, silvarrion), Komponenten-CSS, selbst gehostete Schriften (Space Grotesk, Inter, JetBrains Mono; latin + latin-ext).
- Ausgaben in `dist/`: `tokens.css`, `components.css`, `fonts.css`, `shadcn.css`, `tailwind-preset.js`, `tokens.ts`, `tokens.json`.
- Spezifikation des Mitgliedsausweises in `src/AUSWEIS.md`.
