export type RankTier = { key: string; name: string; aliases?: string[]; divisions: string[]; color: string; icon: string | null; iconMono?: boolean; divisionIcons?: Record<string, string> };
export type GameRole = { slug: string; name: string; sortNo: number };
export type Game = {
  key: string; name: string; short: string; color?: string; publisher: string; slugs: string[]; names: string[];
  trademark: string | null; source: string | null; logo: string | null; logoMono?: boolean;
  /** Ab Katalog-Version 2: Kürzel wie in Hub/Central-DB, Art, Plattform, Sortierung, aktiv, Standardrollen. */
  slug?: string; kind?: "esport" | "casual"; platform?: "pc" | "console" | "mobile" | "cross"; sortNo?: number; active?: boolean; roles?: GameRole[];
  ranks: { system: string; tiers: RankTier[] } | null;
};
export type GamesCatalog = { version: number; notice: string; games: Game[] };
export type RankOption = { key: string; label: string; tier: string; division: string | null; order: number; color: string; icon: string | null; iconMono: boolean };
export type Games = {
  games: Game[]; notice: string;
  findGame(slugOrName: string | Game | null | undefined): Game | null;
  /** #rrggbb aus dem Katalog; null → Akzentfarbe der App verwenden. */
  gameColor(slugOrName: string | Game | null | undefined): string | null;
  rankOptions(game: Game | string): RankOption[];
  parseRank(game: Game | string, label: string | null | undefined): RankOption | null;
  compareRank(game: Game | string, a: string, b: string): -1 | 0 | 1 | null;
  legalLines(onlyWithAssets?: boolean): string[];
};
export declare function createGames(catalog: GamesCatalog | null | undefined): Games;
export declare const GAMES_URL: string;
/** Einzelfunktionen für ein bereits geladenes Spiel-Objekt (ohne Katalog). */
export declare function rankOptions(game: Game | null | undefined): RankOption[];
export declare function parseRank(game: Game | null | undefined, label: string | null | undefined): RankOption | null;
export declare function compareRank(game: Game | null | undefined, a: string, b: string): -1 | 0 | 1 | null;
