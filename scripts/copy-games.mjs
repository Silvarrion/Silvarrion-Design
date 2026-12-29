#!/usr/bin/env node
// Kopiert die Spiel-Logos/Rang-Abzeichen aus dem Paket in den public-Ordner einer App.
// Aufruf (z. B. in "prebuild"/"predev"): node node_modules/silvarrion-design/scripts/copy-games.mjs public/games
import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const from = join(dirname(fileURLToPath(import.meta.url)), "..", "dist", "games");
const to = resolve(process.argv[2] ?? "public/games");
rmSync(to, { recursive: true, force: true });
if (existsSync(from)) cpSync(from, to, { recursive: true });
console.log(`silvarrion-design: Spiel-Bilder → ${to}${existsSync(from) ? "" : " (keine vorhanden, neutrale Darstellung)"}`);
