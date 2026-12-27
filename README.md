# silvarrion-design

Gemeinsame Quelle für Design-Tokens, Komponenten-CSS und Schriften aller Silvarrion-Projekte. Die erzeugten Dateien liegen fertig in `dist/` – beim Installieren wird nichts gebaut.

Das Brand Book (Farben, Typografie, Komponenten, Verwendungshinweise) ist das **Silvarrion Design System**. Dieses Repo ist dessen technische Ausgabe: Was dort festgelegt ist, kommt über `src/tokens.json` hierher.

## Themes

| Theme | Projekte |
|---|---|
| `central` | Esports Central Web + App |
| `hub` | Esportshub, Admin-Panel, federation |
| `silvarrion` | silvarrion.at |
| – | WordPress-Plugin: nur Maße, Radien und Schriften, keine Theme-Farben |

`central` ist der Standard (`:root`); die anderen Themes setzen nur, was abweicht.

## Inhalt

| Datei | Inhalt |
|---|---|
| `dist/tokens.css` | Alle Tokens als CSS-Variablen, je Theme über `data-theme` |
| `dist/components.css` | Komponentenklassen (`.hk-btn`, `.hk-card`, `.sv-member` …) |
| `dist/fonts.css` | `@font-face` für die Schriften in `fonts/` |
| `dist/shadcn.css` | shadcn/ui-Variablen (HSL-Tripel) je Theme |
| `dist/tailwind-preset.js` | Tailwind-Preset (nur `theme.extend`) |
| `dist/tokens.ts` | Themes und Maße als Zahlen für die Expo-App |
| `dist/tokens.json` | Rohdaten |
| `src/AUSWEIS.md` | Verbindliche Spezifikation des Mitgliedsausweises |

## Einbinden

### Next.js (mit Tailwind)

```bash
pnpm add github:Silvarrion/silvarrion-design#v1.2.0
```

```js
// tailwind.config.js
import silvarrion from "silvarrion-design/tailwind-preset";
export default { presets: [silvarrion], content: ["./src/**/*.{ts,tsx}"] };
```

```css
/* globals.css */
@import "silvarrion-design/tokens.css";
@import "silvarrion-design/shadcn.css";     /* nur mit shadcn/ui */
@import "silvarrion-design/components.css"; /* nur wenn die hk-/sv-Klassen gebraucht werden */
@import "silvarrion-design/fonts.css";      /* oder Schriften über next/font laden */
```

```tsx
<html lang="de" data-theme="hub">
```

### Expo-App

```ts
import { themes, spacing, radius, typography } from "silvarrion-design/tokens";

const c = themes.central;
<View style={{ backgroundColor: c.surface, borderRadius: radius.lg, padding: spacing[4] }} />
```

Alle Maße sind Zahlen (px), Easing-Kurven `[x1, y1, x2, y2]`.

### Statische Seiten (silvarrion.at) und WordPress-Plugin

Keine CDN-Links. Die benötigten Dateien aus einem Tag in den eigenen Ordner kopieren, z. B.:

```bash
git clone --depth 1 --branch v1.2.0 https://github.com/Silvarrion/silvarrion-design.git /tmp/sd
cp -r /tmp/sd/dist /tmp/sd/fonts ./assets/silvarrion-design/
```

Die Ordnerstruktur `dist/` + `fonts/` beibehalten, weil `fonts.css` die Schriften über `../fonts/…` lädt. Das WordPress-Plugin nutzt nur den Block `:root { … }` mit Maßen, Radien und Schriften aus `tokens.css` plus `fonts.css`.

## UI/UX-Regeln (ab 1.1.0, erweitert in 1.3.0)

Gelten für alle Oberflächen: Esportshub, Esports Central (Web + App), Admin-Panel, federation, WordPress-Plugin, silvarrion.at. Neue Seiten halten sie ein, bestehende werden schrittweise umgestellt.

| Regel | Umsetzung |
|---|---|
| **Mindestschrift 12px** | Kleinste Stufe `hk-text-xs` (Tailwind `text-xs`). Kein `text-[9px]`/`[10px]`/`[11px]`, auch nicht in Badges. Ausnahme: Druckvorlagen. |
| **Zwei Grau-Stufen** | Lesbarer Nebentext immer `hk-ink-muted` (`text-muted-foreground`), nie per Deckkraft abgeschwächt (`/50`, `/60` …). `hk-ink-dim` nur für Platzhalter und gesperrte Elemente. |
| **Kontrast** | Text ≥ 4,5:1, große Schrift und Icons ≥ 3:1 – gegen die Fläche, auf der er wirklich steht (oft `hk-surface-raised`). |
| **Icon-Buttons** | Jeder Button ohne sichtbaren Text hat ein `aria-label`, das den Eintrag nennt („Bearbeiten: Max Mustermann“), plus Tooltip. Dekorative Icons `aria-hidden`. |
| **Zeilen-Aktionen** | Nie nur beim Darüberfahren: `.hk-row` + `.hk-row-actions` (Touch immer sichtbar, Tastatur bei Fokus) oder ein „⋯“-Menü. |
| **Tippfläche** | Trefferfläche mindestens 44px, die sichtbare Größe darf kleiner sein. `.hk-btn--sm` (sichtbar 38px) und kleine Icon-Buttons haben sie eingebaut, ohne das Layout zu ändern; eigene Elemente nutzen `.hk-touch-target`. Gilt auch für Textlinks in Navigation und Fußzeile (Padding statt größerer Schrift). |
| **Tabs** | Aktiver Tab steht in der URL (`?tab=` oder eigene Unterseite): Zurück, Neuladen und Teilen funktionieren. |
| **Ladezustände** | Jede Seite mit Server-Daten hat ein Gerüst in Seitenform (`.hk-skeleton`), Container mit `role="status"` und „Lädt …“ für Screenreader. Kein leerer Bildschirm, kein generischer Spinner. |
| **Leer, Fehler, offline** | Jede Liste hat einen Leerzustand mit nächstem Schritt; Fehler mit „Erneut versuchen“. |
| **Formulare** | Fehler direkt am Feld (`aria-describedby`), nicht nur als Toast, und erst beim Verlassen des Felds bzw. beim Absenden – nicht beim Tippen. Knopf während des Sendens sperren und den Zustand zeigen; bei einem Fehler „Erneut versuchen“. Eingaben 16px (kein iOS-Zoom). Feldbeschriftungen in normaler Schreibweise (`.hk-field__label`), nicht in Großbuchstaben. |
| **Bewegung** | Zwei Klassen. **Arbeitsbewegung** 150–250 ms (`hk-duration-work`, Standard aller Komponenten): Menüs, Dialoge, Tabs, Checkboxen, Radius-Morph und Füll-Effekt im eingeloggten Bereich; Einblenden ab 95–97 % Größe vom auslösenden Element aus, Ausblenden etwa 20 % kürzer. **Signaturbewegung** (Radius-Morph 600 ms, Sweep 800 ms) nur auf öffentlichen Seiten und bei besonderen Momenten wie einem neuen Badge – per `.hk-motion-signature` auf `<body>` oder einem Container. Keine Bewegung bei Tastaturbedienung und bei Dingen, die dutzendfach am Tag angeklickt werden. Alles nur mit `prefers-reduced-motion: no-preference`. |
| **Hover** | Nur für Maus und Trackpad: `:hover`-Regeln stehen in `@media (hover: hover) and (pointer: fine)`, sonst bleibt der Zustand am Handy nach dem Tippen hängen. Der Gedrückt-Zustand (`:active`, `scale(0.97)`) gilt überall. |
| **Überschriften** | `text-wrap: balance` (keine einzelnen Wörter in der letzten Zeile), Fließtext `pretty`. Keine Kicker (kleine Großbuchstaben-Zeile über der Überschrift) und keine Deko-Nummern („01 ·“). |
| **Zahlen** | In Tabellen, Kennzahlen und Beträgen gleich breit (`tabular-nums`, in Tabellen automatisch). |
| **Gruppen** | Abstand zwischen Gruppen mindestens doppelt so groß wie innerhalb einer Gruppe (z. B. Felder `space-3`, Abschnitte `space-6`). |
| **Verschachtelte Ecken** | Innerer Radius = äußerer Radius − Rahmen − Abstand, aber nie unter die Hälfte des äußeren. Beispiel: Karte `radius-lg` 16px mit 12px Innenabstand → Element darin 8px (`radius-sm`). |
| **Fluchtlinien** | In Navigation, Seitenleisten und Einstellungen höchstens drei senkrechte Kanten, an denen Text beginnt. Icons in einer Spalte, Text in einer, Werte rechtsbündig. |
| **Bestätigen** | Löschen und Trennen über den gemeinsamen Bestätigungsdialog des Projekts, mit Name des Eintrags. |
| **Badges** | Stufe immer als Text (`.hk-badge__tier`), Farbe nur zusätzlich über `tier-*`. Kein Gesamt-Level, keine Rangliste. |
| **Farben** | Nur Tokens, keine festen Hex-Werte im Code (Ausnahme: Druckvorlagen, Ausweis nach `src/AUSWEIS.md`). |

## Änderungen

1. `src/tokens.json` (bzw. `src/components.css`) ändern – nie `dist/` von Hand.
2. `pnpm build`
3. Eintrag in `CHANGELOG.md`
4. Version in `package.json` erhöhen (SemVer: entfernte/umbenannte Tokens = Major)
5. Commit, dann Tag `vX.Y.Z` setzen und pushen

Die GitHub-Action `check` baut bei jedem Push und Pull Request neu und schlägt fehl, wenn `dist/` nicht zu `src/` passt.

## Lizenz

Code unter MIT, Schriften unter SIL Open Font License, Marken ausgenommen – siehe [LICENSE](LICENSE).
