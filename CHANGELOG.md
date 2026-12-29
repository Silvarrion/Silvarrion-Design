# Changelog

## 1.4.0 – 2026-12-29

- **Spiele & Ränge:** neuer Export `silvarrion-design/games` mit Spiel-Katalog (R6 Siege X, CS2/FACEIT, LoL, VALORANT, Rocket League, Overwatch 2), Rangleitern in der richtigen Reihenfolge und Hilfsfunktionen `findGame`, `rankOptions`, `parseRank` („Gold III“, „lvl 10“, „GC2“ …), `compareRank`, `assetUrl`, `legalLines`. Damit gehen Filter wie „Rang ab Gold“.
- **Offizielle Logos/Rang-Abzeichen:** Ablage unter `games/<key>/logo.svg|png` und `games/<key>/ranks/<rang>.png` (Dateien aus den Press-/Brand-Kits, unverändert). Der Build kopiert sie nach `dist/games/`; fehlt eine Datei, ist der Pfad `null` und die Apps zeigen die neutrale Darstellung (Name + Stufenfarbe).
- `scripts/copy-games.mjs` (auch als `silvarrion-design-copy-games`) kopiert die Bilder in den `public`-Ordner einer App.
- Markenhinweise je Spiel (`trademark`) und allgemeiner Hinweis (`NOTICE`) für die Seite Rechtliches.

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
