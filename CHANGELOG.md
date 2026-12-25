# Changelog

## 1.1.0 – 2026-12-26

- **Hub:** `hk-ink-muted` von `#8A8A8A` auf `#949494`. Vorher nur 4,4:1 auf `hk-surface-raised`, jetzt ab 5,0:1 auf allen Flächen (auch `--muted-foreground` in `shadcn.css` und `tokens.ts`).
- **UI/UX-Regeln** im README (gilt für Hub, Central, App, Admin, federation, Plugin): Mindestschrift 12px, nur zwei Grau-Stufen, beschriftete Icon-Buttons, Zeilen-Aktionen, Tabs in der URL, Ladezustände, Tippfläche 44px.
- Neue Klassen in `components.css`: `.hk-row` + `.hk-row-actions` (auf Touch immer sichtbar, sonst bei Hover und Tastaturfokus), `.hk-skeleton` (pulsiert nur ohne „Bewegung reduzieren“), `.hk-touch-target` (44px auf Touch, auch für `.hk-btn--sm.hk-btn--icon`), `.hk-sr-only`.

## 1.0.0 – 2026-12-08

- Erste Version: Tokens (Themes central, hub, silvarrion), Komponenten-CSS, selbst gehostete Schriften (Space Grotesk, Inter, JetBrains Mono; latin + latin-ext).
- Ausgaben in `dist/`: `tokens.css`, `components.css`, `fonts.css`, `shadcn.css`, `tailwind-preset.js`, `tokens.ts`, `tokens.json`.
- Spezifikation des Mitgliedsausweises in `src/AUSWEIS.md`.
