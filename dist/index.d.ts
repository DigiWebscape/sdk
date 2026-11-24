/**
 * DigiWebscape Platform — Official Isomorphic TypeScript SDK (@digiwebscape/sdk)
 * Provides high-level typed namespaces for AI Visibility, Private Insights Telemetry,
 * Webhooks, Workspace API Keys, and Model Context Protocol (MCP) integrations.
 */
import { ApiClient, ApiError } from '@digiwebscape/api-client';
import type { AIPrompt, AIPromptRun, AIVisibilityMetrics, AIVisibilityMetricsHistory, AIRecommendation, MultiEngineComparison, DomainAuditResult, CreatePromptInput, RunCheckInput, UpdateRecommendationInput, AuditDomainInput, AICompetitor, CompetitorGapIntelligence, AddCompetitorInput, RealtimePulseResponse, InsightsMetricsResponse, PrivacySettingsResponse, CollectEventPayload, WebhookEndpoint, CreateWebhookEndpointInput, UpdateWebhookEndpointInput, WebhookDelivery, WebhookEventType, WebhookPayloadFormat, WebhookEventEnvelope, WorkspaceApiKey, CreateApiKeyInput, CreateApiKeyResult, Project, CreateProjectInput, UpdateProjectInput, Organization, HeadlessCmsPagePayload, PageDocument, StudioExportFormat, StudioExportResult, StudioPageAnalytics, MediaAssetUploadResponse } from '@digiwebscape/types';
export interface DigiWebscapeOptions {
    apiKey?: string;
    organizationId?: string;
    baseUrl?: string;
    fetch?: typeof fetch;
}
export type MCPClientTarget = 'claude' | 'cursor' | 'cline' | 'generic';
export interface MCPConfigResult {
    clientType: MCPClientTarget;
    config: Record<string, unknown>;
    instructions: string;
}
export declare class DigiWebscape {
    private readonly client;
    private organizationId;
    private apiKey;
    private baseUrl;
    readonly visibility: VisibilityNamespace;
    readonly insights: InsightsNamespace;
    readonly studio: StudioNamespace;
    readonly webhooks: WebhooksNamespace;
    readonly keys: KeysNamespace;
    readonly projects: ProjectsNamespace;
    readonly mcp: MCPNamespace;
    constructor(options?: DigiWebscapeOptions);
    setApiKey(apiKey: string | null): void;
    setOrganizationId(organizationId: string | null): void;
    getOrganizationId(): string | null;
    static verifyWebhookSignature(payload: string, signatureHeader: string, secret: string, toleranceSeconds?: number): Promise<boolean>;
}
export declare class VisibilityNamespace {
    private readonly client;
    private readonly getOrgId;
    constructor(client: ApiClient, getOrgId: () => string | null);
    getMetrics(projectId: string): Promise<AIVisibilityMetrics>;
    getMetricsHistory(projectId: string, range?: '7d' | '30d' | '90d'): Promise<AIVisibilityMetricsHistory>;
    listPrompts(projectId: string, category?: string): Promise<AIPrompt[]>;
    createPrompt(input: CreatePromptInput): Promise<AIPrompt>;
    deletePrompt(promptId: string): Promise<void>;
    runCheck(input: RunCheckInput): Promise<MultiEngineComparison>;
    listRuns(projectId: string): Promise<AIPromptRun[]>;
    getRun(runId: string): Promise<MultiEngineComparison>;
    listRecommendations(projectId: string): Promise<AIRecommendation[]>;
    updateRecommendation(recommendationId: string, input: UpdateRecommendationInput): Promise<void>;
    auditDomain(input: AuditDomainInput): Promise<DomainAuditResult>;
    listCompetitors(projectId: string): Promise<AICompetitor[]>;
    addCompetitor(input: AddCompetitorInput): Promise<AICompetitor>;
    deleteCompetitor(competitorId: string): Promise<void>;
    getCompetitorGapIntelligence(projectId: string): Promise<CompetitorGapIntelligence>;
}
export declare class InsightsNamespace {
    private readonly client;
    constructor(client: ApiClient);
    getRealtime(projectId: string, window?: '1h' | '24h'): Promise<RealtimePulseResponse>;
    getMetrics(projectId: string, range?: '24h' | '7d' | '30d'): Promise<InsightsMetricsResponse>;
    getPrivacySettings(projectId: string): Promise<PrivacySettingsResponse>;
    updatePrivacySettings(projectId: string, input: {
        retention_days?: number;
        collection_mode?: 'essential' | 'standard' | 'advanced';
        privacy_mode?: 'stateless' | 'strict';
    }): Promise<PrivacySettingsResponse>;
    track(payload: CollectEventPayload): Promise<{
        success: boolean;
        ok: boolean;
    }>;
}
export declare class StudioNamespace {
    private readonly client;
    private readonly getOrgId;
    constructor(client: ApiClient, getOrgId: () => string | null);
    /**
     * Retrieves full headless page payload (compiled HTML, Markdown, Schema JSON-LD, AST blocks).
     */
    getPage(slugOrId: string): Promise<HeadlessCmsPagePayload>;
    /**
     * Imports content (Markdown with frontmatter, WordPress WXR XML, or AST JSON) into a PageDocument.
     */
    importContent(input: {
        content: string;
        format?: 'markdown' | 'wxr' | 'ast' | 'json';
        tenantId?: string;
        projectId?: string;
        slug?: string;
    }): Promise<{
        document: PageDocument;
        blockCount: number;
        format: string;
    }>;
    /**
     * Exports a PageDocument locally or via AST converter into any supported format.
     */
    exportPage(doc: PageDocument, format?: StudioExportFormat, options?: {
        siteOrigin?: string;
        compiledHtml?: string;
    }): StudioExportResult;
    /**
     * Fetches real-time cookieless Private Insights Telemetry™ metrics for a published Studio page.
     */
    getAnalytics(slug: string, range?: string): Promise<StudioPageAnalytics>;
    /**
     * Uploads an asset (WebP, SVG, PNG, ICO, WOFF2) to self-hosted, content-addressable storage.
     */
    uploadAsset(file: {
        name: string;
        type: string;
        base64: string;
        sizeBytes?: number;
    }): Promise<MediaAssetUploadResponse>;
}
export declare class WebhooksNamespace {
    private readonly client;
    private readonly getOrgId;
    constructor(client: ApiClient, getOrgId: () => string | null);
    list(): Promise<WebhookEndpoint[]>;
    create(input: CreateWebhookEndpointInput): Promise<WebhookEndpoint>;
    update(webhookId: string, input: UpdateWebhookEndpointInput): Promise<WebhookEndpoint>;
    delete(webhookId: string): Promise<{
        success: boolean;
        deleted_id: string;
    }>;
    test(webhookId: string): Promise<{
        success: boolean;
        status_code?: number;
        duration_ms?: number;
        error?: string;
    }>;
    listDeliveries(webhookId: string): Promise<WebhookDelivery[]>;
}
export declare class KeysNamespace {
    private readonly client;
    private readonly getOrgId;
    constructor(client: ApiClient, getOrgId: () => string | null);
    list(): Promise<WorkspaceApiKey[]>;
    create(input: CreateApiKeyInput): Promise<CreateApiKeyResult>;
    revoke(keyId: string): Promise<{
        success: boolean;
        revoked_id: string;
    }>;
}
export declare class ProjectsNamespace {
    private readonly client;
    private readonly getOrgId;
    constructor(client: ApiClient, getOrgId: () => string | null);
    list(): Promise<Project[]>;
    create(input: CreateProjectInput): Promise<Project>;
    get(projectId: string): Promise<Project>;
    update(projectId: string, input: UpdateProjectInput): Promise<Project>;
    delete(projectId: string): Promise<{
        success: boolean;
        deleted_id: string;
    }>;
}
export declare class MCPNamespace {
    private readonly baseUrl;
    private readonly getApiKey;
    private readonly getOrgId;
    constructor(baseUrl: string, getApiKey: () => string | null, getOrgId: () => string | null);
    getConfig(clientType?: MCPClientTarget, options?: {
        binaryPath?: string;
        sseUrl?: string;
    }): MCPConfigResult;
}
/**
 * Isomorphic, constant-time verification of webhook signatures conforming to the
 * Standard Webhooks specification using the Web Crypto API.
 */
export declare function verifyWebhookSignature(payload: string, signatureHeader: string, secret: string, toleranceSeconds?: number): Promise<boolean>;
export { ApiError };
export type { AIPrompt, AIPromptRun, AIVisibilityMetrics, AIVisibilityMetricsHistory, AIRecommendation, MultiEngineComparison, DomainAuditResult, CreatePromptInput, RunCheckInput, UpdateRecommendationInput, AuditDomainInput, AICompetitor, CompetitorGapIntelligence, AddCompetitorInput, RealtimePulseResponse, InsightsMetricsResponse, PrivacySettingsResponse, CollectEventPayload, WebhookEndpoint, CreateWebhookEndpointInput, UpdateWebhookEndpointInput, WebhookDelivery, WebhookEventType, WebhookPayloadFormat, WebhookEventEnvelope, WorkspaceApiKey, CreateApiKeyInput, CreateApiKeyResult, Project, CreateProjectInput, UpdateProjectInput, Organization, HeadlessCmsPagePayload, PageDocument, StudioExportFormat, StudioExportResult, StudioPageAnalytics, MediaAssetUploadResponse };
//# sourceMappingURL=index.d.ts.map