export interface LiveModelIntel {
    /** Normalized name key */
    key: string;
    /** Live prompt price in USD per 1M tokens (from OpenRouter) */
    promptPer1M?: number;
    /** Live completion price in USD per 1M tokens (from OpenRouter) */
    completionPer1M?: number;
    /** True if OpenRouter lists both prompt & completion as 0 */
    isFree?: boolean;
    /** Artificial Analysis Intelligence Index */
    intelligenceIndex?: number;
    /** Artificial Analysis blended price USD per 1M tokens */
    aaBlendedPrice?: number;
    /** Artificial Analysis output speed (tokens/sec) */
    outputSpeed?: number;
    /** Artificial Analysis latency / TTFT (seconds) */
    latency?: number;
    /** Artificial Analysis model page URL */
    aaUrl?: string;
}
export interface LiveIntelSnapshot {
    fetchedAt: number;
    openRouterById: Record<string, {
        promptPer1M: number;
        completionPer1M: number;
        isFree: boolean;
        contextLength?: number;
    }>;
    aaBySlug: Record<string, LiveModelIntel>;
    usageUrls: Record<string, string>;
}
/** Direct usage / billing / credits dashboard URLs per provider id. */
export declare const PROVIDER_USAGE_URLS: Record<string, string>;
export declare function normalizeModelKey(raw: string): string;
export declare function parseArtificialAnalysisHtml(html: string): LiveIntelSnapshot['aaBySlug'];
export declare function getLiveIntelSnapshot(forceRefresh?: boolean): Promise<LiveIntelSnapshot>;
//# sourceMappingURL=liveIntel.d.ts.map