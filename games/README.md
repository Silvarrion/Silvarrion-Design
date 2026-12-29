# Spiel-Logos und Rang-Abzeichen

Hier liegen die **offiziellen** Dateien der Publisher. Sie werden nicht nachgezeichnet oder verändert
(Farben, Proportionen, Schutzraum wie im jeweiligen Brand-/Press-Kit).

Ablage je Spiel (`key` aus `src/games.json`):

```
games/<key>/logo.svg            bevorzugt, sonst logo.png (quadratisches Icon-Logo)
games/<key>/ranks/<tier>.png    Abzeichen einer Rangstufe, z. B. games/r6siege/ranks/gold.png
games/<key>/ranks/<tier>-<division>.png   optional, wenn es je Division ein eigenes Abzeichen gibt
                                           (Division klein, z. B. gold-iii.png, gold-3.png)
```

Fehlt eine Datei, zeigen die Apps automatisch die neutrale Darstellung (Name + Stufenfarbe).
`npm run build` meldet, welche Dateien fehlen.

Bezugsquellen stehen je Spiel in `src/games.json` (`source`). Die Hinweistexte (`trademark`, `notice`)
müssen in jeder App auf der Seite „Rechtliches/Impressum" stehen (`legalLines()`).
Bei Riot-Titeln zusätzlich der von Riot vorgegebene Hinweis aus den Developer-Richtlinien.
