/**
 * DigiWebscape Platform — Official Isomorphic TypeScript SDK (@digiwebscape/sdk)
 * Provides high-level typed namespaces for AI Visibility, Private Insights Telemetry,
 * Webhooks, Workspace API Keys, and Model Context Protocol (MCP) integrations.
 */
import { ApiClient, ApiError } from '@digiwebscape/api-client';
import { exportPageDocument } from '@digiwebscape/types';
export class DigiWebscape {
    client;
    organizationId = null;
    apiKey = null;
    baseUrl;
    visibility;
    insights;
    studio;
    webhooks;
    keys;
    projects;
    mcp;
    constructor(options = {}) {
        this.baseUrl = (options.baseUrl || 'https://api.digiwebscape.com').replace(/\/$/, '');
        this.organizationId = options.organizationId || null;
        this.apiKey = options.apiKey || null;
        this.client = new ApiClient({
            baseUrl: this.baseUrl,
            apiKey: this.apiKey,
            activeOrganizationId: this.organizationId,
            fetch: options.fetch
        });
        this.visibility = new VisibilityNamespace(this.client, () => this.organizationId);
        this.insights = new InsightsNamespace(this.client);
        this.studio = new StudioNamespace(this.client, () => this.organizationId);
        this.webhooks = new WebhooksNamespace(this.client, () => this.organizationId);
        this.keys = new KeysNamespace(this.client, () => this.organizationId);
        this.projects = new ProjectsNamespace(this.client, () => this.organizationId);
        this.mcp = new MCPNamespace(this.baseUrl, () => this.apiKey, () => this.organizationId);
    }
    setApiKey(apiKey) {
        this.apiKey = apiKey;
        this.client.setApiKey(apiKey);
    }
    setOrganizationId(organizationId) {
        this.organizationId = organizationId;
        this.client.setActiveOrganizationId(organizationId);
    }
    getOrganizationId() {
        return this.organizationId;
    }
    static verifyWebhookSignature(payload, signatureHeader, secret, toleranceSeconds = 300) {
        return verifyWebhookSignature(payload, signatureHeader, secret, toleranceSeconds);
    }
}
export class VisibilityNamespace {
    client;
    getOrgId;
    constructor(client, getOrgId) {
        this.client = client;
        this.getOrgId = getOrgId;
    }
    async getMetrics(projectId) {
        return this.client.getAIMetrics(projectId, this.getOrgId() || undefined);
    }
    async getMetricsHistory(projectId, range = '30d') {
        return this.client.getAIMetricsHistory(projectId, range, this.getOrgId() || undefined);
    }
    async listPrompts(projectId, category) {
        return this.client.listAIPrompts(projectId, category, this.getOrgId() || undefined);
    }
    async createPrompt(input) {
        return this.client.createAIPrompt(input, this.getOrgId() || undefined);
    }
    async deletePrompt(promptId) {
        return this.client.deleteAIPrompt(promptId, this.getOrgId() || undefined);
    }
    async runCheck(input) {
        return this.client.runAICheck(input, this.getOrgId() || undefined);
    }
    async listRuns(projectId) {
        return this.client.listAIRuns(projectId, this.getOrgId() || undefined);
    }
    async getRun(runId) {
        return this.client.getAIRunDetails(runId, this.getOrgId() || undefined);
    }
    async listRecommendations(projectId) {
        return this.client.listAIRecommendations(projectId, this.getOrgId() || undefined);
    }
    async updateRecommendation(recommendationId, input) {
        return this.client.updateAIRecommendation(recommendationId, input, this.getOrgId() || undefined);
    }
    async auditDomain(input) {
        return this.client.auditDomain(input, this.getOrgId() || undefined);
    }
    async listCompetitors(projectId) {
        return this.client.listCompetitors(projectId, this.getOrgId() || undefined);
    }
    async addCompetitor(input) {
        return this.client.addCompetitor(input, this.getOrgId() || undefined);
    }
    async deleteCompetitor(competitorId) {
        return this.client.deleteCompetitor(competitorId, this.getOrgId() || undefined);
    }
    async getCompetitorGapIntelligence(projectId) {
        return this.client.getCompetitorGapIntelligence(projectId, this.getOrgId() || undefined);
    }
}
export class InsightsNamespace {
    client;
    constructor(client) {
        this.client = client;
    }
    async getRealtime(projectId, window = '24h') {
        return this.client.getInsightsRealtime(projectId, window);
    }
    async getMetrics(projectId, range = '7d') {
        return this.client.getInsightsMetrics(projectId, range);
    }
    async getPrivacySettings(projectId) {
        return this.client.getPrivacySettings(projectId);
    }
    async updatePrivacySettings(projectId, input) {
        return this.client.updatePrivacySettings(projectId, input);
    }
    async track(payload) {
        return this.client.collectEvent(payload);
    }
}
export class StudioNamespace {
    client;
    getOrgId;
    constructor(client, getOrgId) {
        this.client = client;
        this.getOrgId = getOrgId;
    }
    /**
     * Retrieves full headless page payload (compiled HTML, Markdown, Schema JSON-LD, AST blocks).
     */
    async getPage(slugOrId) {
        return this.client.getStudioHeadlessPage(slugOrId, this.getOrgId() || undefined);
    }
    /**
     * Imports content (Markdown with frontmatter, WordPress WXR XML, or AST JSON) into a PageDocument.
     */
    async importContent(input) {
        return this.client.importStudioHeadlessContent(input, this.getOrgId() || undefined);
    }
    /**
     * Exports a PageDocument locally or via AST converter into any supported format.
     */
    exportPage(doc, format = 'markdown', options) {
        return exportPageDocument(doc, format, options);
    }
    /**
     * Fetches real-time cookieless Private Insights Telemetry™ metrics for a published Studio page.
     */
    async getAnalytics(slug, range = '7d') {
        return this.client.getStudioAnalytics(slug, range, this.getOrgId() || undefined);
    }
    /**
     * Uploads an asset (WebP, SVG, PNG, ICO, WOFF2) to self-hosted, content-addressable storage.
     */
    async uploadAsset(file) {
        return this.client.uploadStudioMediaAsset(file, this.getOrgId() || undefined);
    }
}
export class WebhooksNamespace {
    client;
    getOrgId;
    constructor(client, getOrgId) {
        this.client = client;
        this.getOrgId = getOrgId;
    }
    async list() {
        return this.client.listWebhooks(this.getOrgId() || undefined);
    }
    async create(input) {
        const res = await this.client.createWebhook(input, this.getOrgId() || undefined);
        return res.endpoint;
    }
    async update(webhookId, input) {
        const res = await this.client.updateWebhook(webhookId, input, this.getOrgId() || undefined);
        return res.endpoint;
    }
    async delete(webhookId) {
        return this.client.deleteWebhook(webhookId, this.getOrgId() || undefined);
    }
    async test(webhookId) {
        const res = await this.client.testWebhook(webhookId, this.getOrgId() || undefined);
        return res.result;
    }
    async listDeliveries(webhookId) {
        return this.client.listWebhookDeliveries(webhookId, this.getOrgId() || undefined);
    }
}
export class KeysNamespace {
    client;
    getOrgId;
    constructor(client, getOrgId) {
        this.client = client;
        this.getOrgId = getOrgId;
    }
    async list() {
        return this.client.listApiKeys(this.getOrgId() || undefined);
    }
    async create(input) {
        return this.client.createApiKey(input, this.getOrgId() || undefined);
    }
    async revoke(keyId) {
        return this.client.revokeApiKey(keyId, this.getOrgId() || undefined);
    }
}
export class ProjectsNamespace {
    client;
    getOrgId;
    constructor(client, getOrgId) {
        this.client = client;
        this.getOrgId = getOrgId;
    }
    async list() {
        return this.client.listProjects(this.getOrgId() || undefined);
    }
    async create(input) {
        return this.client.createProject(input, this.getOrgId() || undefined);
    }
    async get(projectId) {
        return this.client.getProject(projectId, this.getOrgId() || undefined);
    }
    async update(projectId, input) {
        return this.client.updateProject(projectId, input, this.getOrgId() || undefined);
    }
    async delete(projectId) {
        return this.client.deleteProject(projectId, this.getOrgId() || undefined);
    }
}
export class MCPNamespace {
    baseUrl;
    getApiKey;
    getOrgId;
    constructor(baseUrl, getApiKey, getOrgId) {
        this.baseUrl = baseUrl;
        this.getApiKey = getApiKey;
        this.getOrgId = getOrgId;
    }
    getConfig(clientType = 'cursor', options) {
        const key = this.getApiKey() || 'YOUR_WORKSPACE_API_KEY';
        const org = this.getOrgId() || 'YOUR_ORGANIZATION_ID';
        const command = options?.binaryPath ? options.binaryPath.split(' ')[0] : 'npx';
        const args = options?.binaryPath ? options.binaryPath.split(' ').slice(1) : ['-y', '@digiwebscape/mcp'];
        const sseUrl = options?.sseUrl || `${this.baseUrl}/v1/mcp/sse`;
        if (clientType === 'cursor') {
            return {
                clientType: 'cursor',
                config: {
                    mcpServers: {
                        'digiwebscape': {
                            command,
                            args,
                            env: {
                                DWS_API_KEY: key,
                                DWS_ORG_ID: org,
                                DWS_API_URL: this.baseUrl
                            }
                        }
                    }
                },
                instructions: 'Add this snippet to your Cursor configuration at .cursor/mcp.json'
            };
        }
        if (clientType === 'claude') {
            return {
                clientType: 'claude',
                config: {
                    mcpServers: {
                        'digiwebscape': {
                            command,
                            args,
                            env: {
                                DWS_API_KEY: key,
                                DWS_ORG_ID: org,
                                DWS_API_URL: this.baseUrl
                            }
                        }
                    }
                },
                instructions: 'Paste this snippet into ~/Library/Application Support/Claude/claude_desktop_config.json (macOS) or %APPDATA%\\Claude\\claude_desktop_config.json (Windows)'
            };
        }
        if (clientType === 'cline') {
            return {
                clientType: 'cline',
                config: {
                    mcpServers: {
                        'digiwebscape': {
                            command,
                            args,
                            env: {
                                DWS_API_KEY: key,
                                DWS_ORG_ID: org,
                                DWS_API_URL: this.baseUrl
                            }
                        }
                    }
                },
                instructions: 'Configure this in VS Code under Cline MCP settings.'
            };
        }
        // Generic / SSE swarm
        return {
            clientType: 'generic',
            config: {
                server_url: sseUrl,
                transport: 'sse',
                headers: {
                    Authorization: `Bearer ${key}`,
                    'x-organization-id': org
                }
            },
            instructions: 'Use this endpoint and authorization headers for remote agent swarms and SSE transport.'
        };
    }
}
/**
 * Isomorphic, constant-time verification of webhook signatures conforming to the
 * Standard Webhooks specification using the Web Crypto API.
 */
export async function verifyWebhookSignature(payload, signatureHeader, secret, toleranceSeconds = 300) {
    if (!signatureHeader || !secret) {
        return false;
    }
    const parts = signatureHeader.split(',');
    let timestamp = 0;
    let receivedSignature = '';
    for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.startsWith('t=')) {
            timestamp = parseInt(trimmed.slice(2), 10);
        }
        else if (trimmed.startsWith('v1=')) {
            receivedSignature = trimmed.slice(3);
        }
    }
    if (!timestamp || !receivedSignature || isNaN(timestamp)) {
        return false;
    }
    const now = Math.floor(Date.now() / 1000);
    if (Math.abs(now - timestamp) > toleranceSeconds) {
        return false;
    }
    try {
        const encoder = new TextEncoder();
        const cleanSecret = secret.startsWith('whsec_') ? secret.slice(6) : secret;
        const keyData = encoder.encode(cleanSecret);
        const cryptoKey = await crypto.subtle.importKey('raw', keyData, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
        const signedPayload = `${timestamp}.${payload}`;
        const signatureBuffer = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(signedPayload));
        const hashArray = Array.from(new Uint8Array(signatureBuffer));
        const expectedSignature = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
        if (expectedSignature.length !== receivedSignature.length) {
            return false;
        }
        let result = 0;
        for (let i = 0; i < expectedSignature.length; i++) {
            result |= expectedSignature.charCodeAt(i) ^ receivedSignature.charCodeAt(i);
        }
        return result === 0;
    }
    catch {
        return false;
    }
}
export { ApiError };
//# sourceMappingURL=index.js.map