export type RankTier = { key: string; name: string; aliases?: string[]; divisions: string[]; color: string; icon: string | null; divisionIcons?: Record<string, string> };
export type Game = {
  key: string; name: string; short: string; publisher: string; slugs: string[]; names: string[];
  trademark: string; source: string; logo: string | null;
  ranks: { system: string; tiers: RankTier[] } | null;
};
export type RankOption = { key: string; label: string; tier: string; division: string | null; order: number; color: string; icon: string | null };
export declare const GAMES: Game[];
export declare const NOTICE: string;
export declare function findGame(slugOrName: string | null | undefined): Game | null;
export declare function assetUrl(base: string, path: string | null): string | null;
export declare function rankOptions(game: Game | string): RankOption[];
export declare function parseRank(game: Game | string, label: string | null | undefined): RankOption | null;
export declare function compareRank(game: Game | string, a: string, b: string): -1 | 0 | 1 | null;
export declare function legalLines(onlyWithAssets?: boolean): string[];
