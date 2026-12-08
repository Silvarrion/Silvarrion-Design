# Digitaler Mitgliedsausweis – gemeinsame Spezifikation

Gilt für Esportshub, Esports Central (Web + PWA-Offline) und die Mobile-App. Diese Datei liegt identisch in beiden Repos.

## Format

- Karte im **ID-1-Format** (85,6 × 54 mm, Seitenverhältnis 85,6 : 54), skaliert auf die verfügbare Breite.
- Farben aus den Halogen-Tokens (`--hk-*`), Fläche `--hk-surface`, Rand `--hk-hairline`. Kein Cyan.

## Aufbau (von oben nach unten)

1. **Kopfband** in Vereinsfarbe (`orgColor`, fehlt oder ungültig → `#22D3EE`, Hub-Default `colorPrimary`): Vereinslogo (oder Initialen), Vereinsname, rechts „Mitgliedsausweis“. Textfarbe schwarz oder weiß, je nach Helligkeit der Vereinsfarbe.
2. **Körper**: links **Foto** (oder Initialen), rechts
   - **Name** (Vor- und Nachname, sonst „—“)
   - **Nr.** Mitgliedsnummer (sonst „—“)
   - **Kategorie** (Beitragskategorie, nur wenn gesetzt)
   - **Status**-Badge: `active` Aktiv, `passive` Passiv, `honorary` Ehrenmitglied, `pending` Ausstehend, `cancelled` Gekündigt
3. **Fußzeile**: „Mitglied seit …“ links, „Gültig bis …“ rechts (Datum `de-AT`). Abgelaufen → „Gültig bis“ in `--hk-danger`, Kartenrand rot, Hinweis „Ausweis abgelaufen“ über der Karte.

## Prüf-Code

- **Unter** der Karte, nicht auf ihr: QR-Code mit dem Inhalt `verifyUrl`, schwarz auf weiß, Quiet Zone 4 Module.
- Nur wenn `verifyUrl` auf `^https://(www\.)?esportshub\.app/v/[a-f0-9]{32}$` passt; sonst entfällt der Block ganz.
- Offline wird der QR beim Speichern als Data-URL erzeugt und mitgespeichert.

## Daten

`verifyUrl` und `orgColor` kommen vom Hub (`/api/members/verify-central`), beide nullable und additiv.
