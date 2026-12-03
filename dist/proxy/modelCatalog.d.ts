export interface CatalogIdentity {
    name: string;
    externalModelName?: string;
    displayName?: string;
}
export declare function legacyModelSlug(model: CatalogIdentity): string;
/** An always-available routing alias tied to the saved model, including its effort settings. */
export declare function localModelSlug(model: CatalogIdentity): string;
export declare function catalogModelSlug(model: CatalogIdentity, models: CatalogIdentity[]): string;
export declare function matchesModelSlug(model: CatalogIdentity, value: string, models: CatalogIdentity[]): boolean;
export declare function fallbackModelDisplayName(model: CatalogIdentity): string;
/** The native IDE resolves sorted options by label, so display labels must also be unique. */
export declare function catalogDisplayNames(models: CatalogIdentity[], upstream?: unknown): Map<string, string>;
export declare const THINKING_LEVEL_ORDER: readonly ["none", "minimal", "low", "medium", "high", "xhigh", "max"];
export type StandardThinkingEffort = (typeof THINKING_LEVEL_ORDER)[number];
export declare const THINKING_LEVEL_LABELS: Record<StandardThinkingEffort, string>;
export declare const THINKING_LEVEL_BUDGETS: Record<StandardThinkingEffort, number>;
/** Parse sibling effort-variant labels created as `<Base> (<effort>)`. */
export declare function parseEffortDisplayName(label: string): {
    base: string;
    effort: StandardThinkingEffort;
} | undefined;
export interface CatalogThinkingLevel {
    thinkingSuffix: string;
    thinkingDisplayName: string;
}
export interface CatalogModelGroup {
    displayName: string;
    supportedThinkingLevels: CatalogThinkingLevel[];
}
export interface CatalogEntry {
    slug: string;
    mapEntry: Record<string, unknown>;
    listEntry: Record<string, unknown>;
}
export type NativeModelRole = 'orchestrator' | 'executor';
export interface OrchestratorRoleIds {
    orchestrators: string[];
    executors: string[];
}
/**
 * Append opted-in custom catalog IDs to the `orchestrator-model-roles` flag in a
 * Cloud Code `ListExperimentsResponse` without touching any other flag or order.
 */
export declare function mergeOrchestratorModelRoles(upstream: unknown, roles: OrchestratorRoleIds): {
    changed: boolean;
    payload: unknown;
};
/** Preserve native metadata while advertising only configured custom models in every response shape. */
export declare function mergeCloudCodeCatalog(upstream: unknown, entries: CatalogEntry[], groupedModels?: Record<string, CatalogModelGroup>): Record<string, unknown>;
//# sourceMappingURL=modelCatalog.d.ts.map