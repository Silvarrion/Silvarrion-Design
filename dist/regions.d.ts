export type Region = "wien" | "niederoesterreich" | "oberoesterreich" | "steiermark" | "kaernten" | "salzburg" | "tirol" | "vorarlberg" | "burgenland";
export declare const REGIONS_URL: string;
export declare const REGIONS: Readonly<Record<Region, { de: string; en: string }>>;
export declare const ABROAD: Readonly<{ key: "ausland"; de: string; en: string }>;
export declare const REGION_KEYS: readonly Region[];
export declare function isRegion(v: unknown): v is Region;
/** Name zum Schlüssel (auch „ausland“); unbekannt → null. */
export declare function regionLabel(key: string | null | undefined, locale?: string): string | null;
