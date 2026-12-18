interface HealthResponse {
	ok: boolean;
	version?: string;
	request_id: string;
	timestamp: string;
	environment?: string;
	database?: "connected" | "disconnected" | "simulated";
}
type Role = "owner" | "admin" | "member" | "viewer";
interface User {
	id: string;
	email: string;
	email_normalized: string;
	name: string;
	country_code?: string | null;
	avatar_url?: string | null;
	status: "active" | "suspended" | "pending_verification";
	created_at: string;
	updated_at: string;
}
export interface Organization {
	id: string;
	name: string;
	slug: string;
	created_at: string;
	updated_at: string;
}
interface OrganizationMember {
	id: string;
	organization_id: string;
	user_id: string;
	role: Role;
	product_scopes?: ProjectProduct[] | null;
	hide_docs?: boolean;
	created_at: string;
}
type ProjectProduct = "ai_visibility" | "private_insights" | "studio" | "commerce" | "sovereign_edge_mesh";
export interface Project {
	id: string;
	organization_id: string;
	name: string;
	slug: string;
	domain?: string;
	status: "active" | "archived";
	enabled_products?: ProjectProduct[];
	inactivated_at?: string;
	created_at: string;
	updated_at: string;
}
type PolicyAcceptanceSource = "signup" | "claim" | "oauth" | "in_app" | "notice";
interface PolicyAcceptance {
	terms_version: string;
	privacy_version: string;
	source: PolicyAcceptanceSource;
	accepted_at: string;
}
type PolicyNoticeState = "none" | "notice" | "required";
interface PolicyStatus {
	state: PolicyNoticeState;
	release_id: string;
	terms_version: string;
	privacy_version: string;
	/** True when the announced version already applies. */
	in_effect: boolean;
	/** ISO date (YYYY-MM-DD) the announced version took or takes effect. */
	effective_on: string;
	/** Plain-language summary of what changed. Empty when nothing is pending. */
	changes: string[];
}
interface PolicyHistoryResponse {
	status: PolicyStatus;
	acceptances: PolicyAcceptance[];
}
interface DpaAcceptance {
	dpa_version: string;
	company_legal_name: string;
	signer_name: string;
	signer_title: string;
	signer_email: string;
	accepted_at: string;
}
interface DpaStatusResponse {
	current_version: string;
	/** Acceptance of the current version, or null if nobody has accepted it for this workspace. */
	current: DpaAcceptance | null;
	history: DpaAcceptance[];
}
interface AcceptDpaInput {
	company_legal_name: string;
	signer_name: string;
	signer_title: string;
	authority_confirmed: true;
}
interface SignupInput {
	name: string;
	email: string;
	password?: string;
	country_code?: string;
	claim_slug?: string;
	/** The user ticked the box confirming their age and agreeing to the Terms. */
	accepted_terms: boolean;
}
interface LoginInput {
	email: string;
	password?: string;
}
interface AuthResponse {
	user: User;
	organization?: Organization;
	role?: Role;
	requiresEmailVerification?: boolean;
}
interface OrganizationMembershipDetail {
	organization: Organization;
	role: Role;
	product_scopes?: ProjectProduct[] | null;
	hide_docs?: boolean;
	joined_at: string;
}
interface AuthMeResponse {
	user: User;
	organizations: OrganizationMembershipDetail[];
	currentOrganization: Organization | null;
	currentRole: Role | null;
	currentProductScopes?: ProjectProduct[] | null;
	currentHideDocs?: boolean;
	policy?: PolicyStatus;
}
interface InviteMemberInput {
	email: string;
	role: Role;
	product_scopes?: ProjectProduct[] | null;
	hide_docs?: boolean;
}
interface UpdateMemberRoleInput {
	role?: Role;
	product_scopes?: ProjectProduct[] | null;
	hide_docs?: boolean;
}
interface CreateOrganizationInput {
	name: string;
	slug?: string;
}
interface UpdateOrganizationInput {
	name?: string;
	slug?: string;
}
export interface CreateProjectInput {
	name: string;
	slug?: string;
	domain?: string;
	enabled_products?: ProjectProduct[];
}
export interface UpdateProjectInput {
	name?: string;
	status?: "active" | "archived";
	enabled_products?: ProjectProduct[];
}
interface AccountDeletionBlocker {
	organization_id: string;
	organization_name: string;
	/** `transfer_ownership`: other people use the workspace and nobody else owns it. `cancel_plan`: a paid plan will renew. */
	reason: "transfer_ownership" | "cancel_plan";
}
interface AccountDeletionSummary {
	blockers: AccountDeletionBlocker[];
	/** Workspaces only this person uses, deleted with the account. */
	workspaces_to_delete: {
		id: string;
		name: string;
	}[];
}
interface DeleteAccountInput {
	confirm_email: string;
	password?: string;
}
type AIEngineId = "perplexity" | "openai" | "claude" | "gemini";
type AIPromptCategory = "brand" | "category" | "commercial" | "comparison" | "problem" | "recommendation" | "competitor_alternative";
type AIPromptSchedule = "manual" | "daily" | "weekly";
export interface AIPrompt {
	id: string;
	projectId: string;
	category: AIPromptCategory;
	promptText: string;
	active: boolean;
	schedule: AIPromptSchedule;
	lastRunAt?: string | null;
	createdAt: string;
	updatedAt: string;
}
type AIRunStatus = "queued" | "running" | "completed" | "failed";
export interface AIPromptRun {
	id: string;
	projectId: string;
	promptId: string;
	provider: string;
	model: string;
	engine: AIEngineId | "composite";
	status: AIRunStatus;
	cachedAtEdge: boolean;
	startedAt: string;
	completedAt?: string | null;
	errorCode?: string | null;
}
interface AICitation {
	id: string;
	aiResponseId?: string;
	url: string;
	domain: string;
	title?: string | null;
	position?: number | null;
	citationType: "organic" | "directory" | "editorial" | "competitor" | "social";
}
export interface AICompetitor {
	id: string;
	projectId: string;
	name: string;
	domain?: string;
	createdAt: string;
}
export interface AIVisibilityMetrics {
	id: string;
	projectId: string;
	metricDate: string;
	visibilityScore: number;
	consensusRate: number;
	mentionRate: number;
	recommendationRate: number;
	citationRate: number;
	positionScore: number;
	sentimentScore: number;
	createdAt: string;
}
type RecommendationCategory = "schema" | "citation" | "content" | "competitor" | "technical";
type RecommendationPriority = "high" | "medium" | "low";
type RecommendationStatus = "open" | "implemented" | "dismissed";
export interface AIRecommendation {
	id: string;
	projectId: string;
	category: RecommendationCategory;
	title: string;
	what: string;
	why: string;
	impact: RecommendationPriority;
	effort: RecommendationPriority;
	evidenceJson?: Record<string, unknown> | null;
	status: RecommendationStatus;
	createdAt: string;
	updatedAt: string;
}
interface EngineComparisonResult {
	engine: AIEngineId;
	model: string;
	mentioned: boolean;
	position: number | null;
	sentiment: "positive" | "neutral" | "negative";
	sentimentScore: number;
	recommendationStrength: number;
	citations: AICitation[];
	competitors: string[];
	snippet: string;
	rawText: string;
}
interface CrossEngineCitation {
	domain: string;
	url?: string;
	frequency: number;
	engines: AIEngineId[];
}
export interface MultiEngineComparison {
	runId: string;
	promptId: string;
	promptText: string;
	consensusRate: number;
	cachedAtEdge: boolean;
	engines: Record<AIEngineId, EngineComparisonResult>;
	crossEngineCitations: CrossEngineCitation[];
	recommendations: AIRecommendation[];
	createdAt: string;
}
interface LlmsTxtAuditResult {
	hasLlmsTxt: boolean;
	llmsTxtUrl?: string;
	hasFullVersion: boolean;
	fullVersionUrl?: string;
	title?: string;
	summary?: string;
	linkCount: number;
	status: "valid" | "invalid_syntax" | "not_found" | "error";
	fileSizeBytes?: number;
}
interface SchemaAuditResult {
	hasJsonLd: boolean;
	detectedTypes: string[];
	missingRecommendedTypes: string[];
	organizationValid: boolean;
	/** Whether the organization links to its profiles elsewhere. */
	organizationHasSameAs?: boolean;
	productValid?: boolean;
	hasFaq: boolean;
	syntaxErrorsCount: number;
}
interface AgentReadinessCheck {
	key: "robots_txt" | "ai_crawlers" | "llms_txt" | "markdown_negotiation" | "structured_schema" | "discovery_protocols";
	label: string;
	passed: boolean;
	detail: string;
}
interface AgentReadinessAuditResult {
	score: number;
	grade: "Ready" | "Partial" | "Needs Work";
	markdownNegotiationSupported: boolean;
	markdownTokenSavingsPct?: number;
	hasRobotsTxt: boolean;
	hasContentSignals: boolean;
	hasLlmsTxt: boolean;
	hasSitemap: boolean;
	hasJsonLd: boolean;
	hasAtpManifest: boolean;
	checks: AgentReadinessCheck[];
}
interface AISearchBotAccess {
	oaiSearchBot: boolean;
	claudeSearchBot: boolean;
	perplexityBot: boolean;
	googlebot: boolean;
}
interface HomepageSignals {
	wordCount: number;
	hasH1: boolean;
	hasCanonical: boolean;
	hasMetaDescription: boolean;
	hasOpenGraph: boolean;
	noindex: boolean;
	isClientShell: boolean;
	/** True when the page exceeded the read limit, so absent signals are unproven. */
	truncated: boolean;
}
type AuditResourceOutcome = "found" | "invalid" | "missing" | "unavailable";
export interface DomainAuditResult {
	domain: string;
	accessible: boolean;
	statusCode?: number;
	aiBotAccess: {
		gptBot: boolean;
		claudeBot: boolean;
		perplexityBot: boolean;
		googleExtended: boolean;
	};
	hasSitemap: boolean;
	sitemapUrl?: string;
	discoveredUrlsCount?: number;
	hasJsonLd: boolean;
	detectedSchemaTypes: string[];
	llmsTxt?: LlmsTxtAuditResult;
	schemaAudit?: SchemaAuditResult;
	agentReadiness?: AgentReadinessAuditResult;
	searchBotAccess?: AISearchBotAccess;
	homepage?: HomepageSignals;
	resources?: {
		robots: AuditResourceOutcome;
		sitemap: AuditResourceOutcome;
		llmsTxt: AuditResourceOutcome;
	};
	renderedViaBrowserFallback?: boolean;
	auditPausedByRobots?: boolean;
	notes: string[];
}
export interface CreatePromptInput {
	projectId: string;
	category: AIPromptCategory;
	promptText: string;
	schedule?: AIPromptSchedule;
}
export interface RunCheckInput {
	projectId: string;
	promptId: string;
	engines?: AIEngineId[];
}
export interface UpdateRecommendationInput {
	status: RecommendationStatus;
}
export interface AuditDomainInput {
	projectId: string;
	hostname: string;
}
export interface AddCompetitorInput {
	projectId: string;
	name: string;
	domain?: string;
}
interface AIProviderStatus {
	mode: "auto" | "live" | "mock" | "local";
	resolvedMode: "live" | "mock" | "local";
	live: boolean;
	gatewayConfigured: boolean;
	neuralCacheEnabled: boolean;
	localLlmConfigured: boolean;
	providers: {
		openrouter: boolean;
		openai: boolean;
		perplexity: boolean;
		anthropic: boolean;
		gemini: boolean;
	};
}
type CronRunStatus = "running" | "completed" | "failed" | "partial_failure";
interface AICronLog {
	id: string;
	cronExpression: string;
	scheduleType: string;
	status: CronRunStatus;
	promptsTotal: number;
	promptsSuccess: number;
	promptsFailed: number;
	projectsProcessed: number;
	durationMs: number;
	errorMessage?: string | null;
	createdAt: string;
}
interface SchedulerCronConfig {
	expression: string;
	schedule: "daily" | "weekly";
	description: string;
}
interface SchedulerStatus {
	active: boolean;
	crons: SchedulerCronConfig[];
	lastCronRun: AICronLog | null;
	stats: {
		totalScheduledPrompts: number;
		dailyPrompts: number;
		weeklyPrompts: number;
		manualPrompts: number;
	};
}
interface TriggerSchedulerInput {
	schedule?: "daily" | "weekly" | "all";
}
interface MetricsHistorySummary {
	startScore: number;
	endScore: number;
	delta: number;
	trend: "improving" | "declining" | "stable";
}
export interface AIVisibilityMetricsHistory {
	projectId: string;
	range: "7d" | "30d" | "90d";
	history: AIVisibilityMetrics[];
	summary: MetricsHistorySummary;
}
interface CompetitorShareItem {
	name: string;
	domain?: string;
	citationShare: number;
	recommendationRate: number;
	mentionCount: number;
	topEngines: AIEngineId[];
}
interface CompetitorGapItem {
	promptId: string;
	promptText: string;
	category: AIPromptCategory;
	competitorsMentioned: string[];
	brandMentioned: boolean;
	opportunity: "high" | "medium" | "low";
}
interface SourceAttributionItem {
	domain: string;
	url?: string;
	citationType: "editorial" | "directory" | "documentation" | "competitor_page" | "ugc" | "unknown";
	citingBrand: boolean;
	citingCompetitors: string[];
	frequency: number;
}
export interface CompetitorGapIntelligence {
	projectId: string;
	competitors: CompetitorShareItem[];
	brandShareOfVoice: number;
	totalPromptsEvaluated: number;
	gapPrompts: CompetitorGapItem[];
	topSources: SourceAttributionItem[];
}
type SubscriptionPlanId = "free" | "free_trial" | "starter" | "growth" | "agency" | "launch" | "pro" | "scale" | "ai_starter" | "ai_growth" | "ai_agency" | "insight_starter" | "insight_growth" | "insight_agency" | "studio_starter" | "studio_growth" | "studio_agency" | "commerce_starter" | "commerce_growth" | "commerce_agency" | "agent_starter" | "agent_growth" | "agent_agency";
type PlanCategory = "platform" | "ai_visibility" | "private_insight" | "studio" | "commerce" | "agent";
type TopUpPackId = "ai_checks_1k" | "ai_checks_3k" | "ai_checks_10k";
type SubscriptionStatus = "trialing" | "active" | "past_due" | "canceled" | "unpaid" | "incomplete";
type BillingInterval = "month" | "year";
interface Subscription {
	id: string;
	organization_id: string;
	provider_customer_id: string;
	provider_subscription_id?: string | null;
	plan_id: SubscriptionPlanId;
	status: SubscriptionStatus;
	billing_interval: BillingInterval;
	current_period_start: string;
	current_period_end: string;
	cancel_at_period_end: boolean;
	created_at: string;
	updated_at: string;
}
interface UnifiedCreditUsageByProduct {
	visibility: number;
	studio: number;
	commerce: number;
	agent: number;
}
interface UnifiedCreditSummary {
	total_credits_allocated: number;
	total_credits_used: number;
	total_credits_remaining: number;
	usage_percent: number;
	by_product: UnifiedCreditUsageByProduct;
}
interface UsageSummary {
	ai_checks_count: number;
	bonus_ai_checks?: number;
	pageviews_count: number;
	ai_checks_limit: number;
	pageviews_limit: number;
	ai_checks_percent: number;
	pageviews_percent: number;
	prompts_count?: number;
	prompts_limit?: number;
	credits?: UnifiedCreditSummary;
}
interface SubscriptionDetailsResponse {
	subscription: Subscription;
	plan: {
		id: SubscriptionPlanId;
		name: string;
		monthlyPriceUSD: number;
		annualMonthlyPriceUSD?: number;
		category?: PlanCategory;
		badge?: string;
		storageGB?: number;
		aiVisibility: {
			projects: number;
			monthlyChecks: number;
			promptsPerProject: number;
		};
		privateInsight: {
			sites: number;
			monthlyPageviews: number;
			retentionDays: number;
		};
	};
	usage: UsageSummary;
	trial?: {
		eligible: boolean;
		activated: boolean;
		expires_at?: string;
	};
}
interface CreateCheckoutSessionInput {
	organization_id: string;
	plan_id: Exclude<SubscriptionPlanId, "free_trial">;
	billing_interval?: BillingInterval;
	success_url: string;
	cancel_url: string;
}
interface CreateTopUpCheckoutInput {
	organization_id: string;
	pack_id: TopUpPackId;
	success_url: string;
	cancel_url: string;
}
interface CreateCheckoutSessionResponse {
	checkoutUrl: string;
	sessionId: string;
}
interface CreateCustomerPortalInput {
	organization_id: string;
	return_url: string;
}
interface CreateCustomerPortalResponse {
	portalUrl: string;
}
type CollectionMode = "essential" | "standard" | "advanced";
type PrivacyMode = "stateless" | "strict";
type AnalyticsSiteStatus = "active" | "paused" | "archived";
interface AnalyticsSite {
	id: string;
	project_id: string;
	site_key: string;
	hostname: string;
	status: AnalyticsSiteStatus;
	collection_mode: CollectionMode;
	retention_days: number;
	created_at: string;
	updated_at: string;
}
interface AnalyticsSettings {
	id: string;
	site_id: string;
	privacy_mode: PrivacyMode;
	collection_mode: CollectionMode;
	retention_days: number;
	allowed_origins: string[];
	created_at: string;
	updated_at: string;
}
export interface CollectEventPayload {
	domain: string;
	path: string;
	title?: string;
	referrer?: string;
	screen_width?: number;
	event_type?: "pageview" | "goal" | "custom" | "friction";
	event_name?: string;
	duration?: number;
	velocity_ms?: number;
	dwell_ms?: number;
	scroll_pct?: number;
	rage_clicks?: number;
	dead_clicks?: number;
}
interface RealtimePulseBar {
	label: string;
	height: number;
	count: number;
}
export interface RealtimePulseResponse {
	window: "1h" | "24h";
	liveVisitors: number;
	volume: string;
	avgRate: string;
	peakRate: string;
	badgeLabel: string;
	bars: RealtimePulseBar[];
	locked?: boolean;
	trial_expired?: boolean;
	upgrade_message?: string;
}
interface PageStat {
	path: string;
	views: number;
	percentage: number;
}
interface TrafficStat {
	source: string;
	category: string;
	visitors: number;
	percentage: number;
}
interface GeoStat {
	country: string;
	code: string;
	visitors: number;
	percentage: number;
}
interface DeviceStat {
	device: string;
	visitors: number;
	percentage: number;
}
interface CampaignStat {
	campaign: string;
	source: string;
	medium: string;
	visitors: number;
	views: number;
	conversions: number;
	conversion_rate: number;
	percentage: number;
}
export interface InsightsMetricsResponse {
	range: "24h" | "7d" | "30d";
	uniqueVisitors: string;
	uniqueDelta: string;
	totalPageviews: string;
	pageviewsDelta: string;
	avgDuration: string;
	durationDelta: string;
	bounceRate: string;
	bounceDelta: string;
	liveVisitors: number;
	topPages: PageStat[];
	trafficSources: TrafficStat[];
	geography: GeoStat[];
	devices: DeviceStat[];
	campaigns: CampaignStat[];
	locked?: boolean;
	trial_expired?: boolean;
	upgrade_message?: string;
}
export interface PrivacySettingsResponse {
	site: AnalyticsSite;
	settings: AnalyticsSettings;
	/** When the site's proxy token was created, or null when there is none. The token itself is never returned. */
	proxyTokenCreatedAt: string | null;
	dataRetentionDays: number;
	totalStoredEvents: number;
	statelessPrivacyShieldActive: boolean;
}
interface InsightsProxyTokenResponse {
	/** Shown once. Add it to the customer's proxy as the X-Insights-Proxy-Token header. */
	token: string;
	createdAt: string;
}
interface DeleteAnalyticsDataResponse {
	success: boolean;
	deletedRecords: number;
	site_id: string;
}
interface InsightsGoalStat {
	goalName: string;
	conversions: number;
	avgVelocityMs: number;
}
interface InsightsGoalsResponse {
	range: "24h" | "7d" | "30d";
	goals: InsightsGoalStat[];
}
interface InsightsFrictionPageStat {
	path: string;
	samples: number;
	avgDwellMs: number;
	scroll25: number;
	scroll50: number;
	scroll75: number;
	scroll100: number;
	rageClicks: number;
	deadClicks: number;
}
interface InsightsFrictionResponse {
	range: "24h" | "7d" | "30d";
	pages: InsightsFrictionPageStat[];
}
interface InsightsShareLink {
	id: string;
	isActive: boolean;
	createdAt: string;
}
interface InsightsShareLinksResponse {
	links: InsightsShareLink[];
}
interface CreateInsightsShareLinkResponse {
	id: string;
	token: string;
	shareUrl: string;
	createdAt: string;
}
interface LikelyTriggeringPrompt {
	promptId: string;
	promptText: string;
	engine: string;
	citationUrl: string;
	position: number;
}
interface PromptAttributionItem {
	landingPath: string;
	pageviews: number;
	visitors: number;
	aiReferralVisits: number;
	likelyPrompts: LikelyTriggeringPrompt[];
}
interface InsightsPromptAttributionResponse {
	range: "24h" | "7d" | "30d";
	items: PromptAttributionItem[];
	methodologyNote: string;
}
type AiReadinessBand = "Readiness Strong" | "Needs Remediation" | "Critical Blockers";
interface ClaimInfoResponse {
	auditId: string;
	email: string;
	brandName: string;
	domain: string;
	readinessScore: number;
	band: AiReadinessBand;
	claimed: boolean;
	expiresAt: string;
}
interface ClaimAuditInput {
	claim_token?: string;
	claimToken?: string;
	password: string;
	name?: string;
	country_code?: string;
	/** The user ticked the box confirming their age and agreeing to the Terms. */
	accepted_terms: boolean;
}
interface ClaimAuditResponse {
	success: boolean;
	user: {
		id: string;
		email: string;
		name: string;
		status: string;
	};
	organization: {
		id: string;
		name: string;
		slug: string;
	};
	project: {
		id: string;
		name: string;
		slug: string;
	};
	role: "owner";
}
type InquiryServiceInterest = "ai_audit" | "private_insight" | "full_platform" | "enterprise_consulting" | (string & {});
interface PublicInquiryInput {
	name: string;
	email: string;
	brand_name?: string | null;
	brandName?: string | null;
	website?: string | null;
	service_interest?: InquiryServiceInterest | null;
	serviceInterest?: InquiryServiceInterest | null;
	preferred_window_start?: string | null;
	preferredWindowStart?: string | null;
	preferred_window_end?: string | null;
	preferredWindowEnd?: string | null;
	timezone: string;
	notes?: string | null;
	message?: string | null;
	source_context?: string | null;
	sourceContext?: string | null;
	hp_field?: string | null;
	website_hp?: string | null;
	company_hp?: string | null;
}
interface PublicInquiryResponse {
	success: boolean;
	message: string;
	inquiry_id: string;
}
type AtpProtocolVersion = "ATP/1.0";
type SubscriptionInterval = "monthly" | "quarterly" | "annual";
interface ProductVariant {
	id: string;
	sku: string;
	title: string;
	options: Record<string, string>;
	price_cents: number;
	stock_quantity: number;
	in_stock: boolean;
	is_subscription?: boolean;
	subscription_interval?: SubscriptionInterval;
}
interface AtpCatalogItem {
	sku: string;
	title: string;
	in_stock: boolean;
	available_quantity: number;
	currency: string;
	unit_price_cents: number;
	reservation_ttl_seconds: number;
	agent_purchase_enabled: boolean;
	checkout_url?: string;
	variants?: ProductVariant[];
	is_subscription?: boolean;
	subscription_interval?: SubscriptionInterval;
	tier_id?: string;
	metadata?: Record<string, unknown>;
}
interface AtpInventoryResponse {
	protocol: AtpProtocolVersion;
	timestamp: string;
	total_items: number;
	items: AtpCatalogItem[];
	item?: AtpCatalogItem;
}
interface AtpReserveRequest {
	sku: string;
	quantity: number;
	currency?: string;
	agent_id?: string;
	agent_name?: string;
	buyer_reference?: string;
	is_subscription?: boolean;
	subscription_interval?: SubscriptionInterval;
}
interface AtpReserveResponse {
	protocol: AtpProtocolVersion;
	reservation_id: string;
	status: "reserved" | "expired" | "settled";
	sku: string;
	title: string;
	reserved_quantity: number;
	currency: string;
	unit_price_cents: number;
	total_price_cents: number;
	expires_at: string;
	expires_in_seconds: number;
	checkout_url: string;
	terms: string;
	is_subscription?: boolean;
	subscription_interval?: SubscriptionInterval;
	renewal_price_cents?: number;
}
type SemanticHtmlTag = "header" | "main" | "section" | "article" | "aside" | "footer" | "nav" | "div";
type BlockCategory = "hero" | "features" | "bio" | "commerce" | "content" | "social-proof" | "cta" | "navigation" | "forms" | "booking" | "media" | "portfolio";
interface BlockStyleTokens {
	backgroundColor?: string;
	textColor?: string;
	paddingY?: "none" | "sm" | "md" | "lg" | "xl";
	paddingX?: "none" | "sm" | "md" | "lg" | "xl";
	marginTop?: "none" | "sm" | "md" | "lg" | "xl";
	marginBottom?: "none" | "sm" | "md" | "lg" | "xl";
	containerWidth?: "narrow" | "standard" | "wide" | "full";
	borderRadius?: "none" | "sm" | "md" | "lg" | "full";
	hasSpotlight?: boolean;
	align?: "left" | "center" | "right";
	customCss?: string;
}
interface SchemaMetadata {
	schemaType?: "WebSite" | "Organization" | "Product" | "Article" | "FAQPage" | "Person" | "Service";
	headline?: string;
	description?: string;
	sku?: string;
	price?: number;
	currency?: string;
	inStock?: boolean;
	authorName?: string;
	sameAs?: string[];
}
interface BlockNode {
	id: string;
	type: string;
	semanticTag: SemanticHtmlTag;
	category: BlockCategory;
	order: number;
	props: Record<string, unknown>;
	styles: BlockStyleTokens;
	children?: BlockNode[];
	schema?: SchemaMetadata;
}
interface ConsentCategory {
	id: string;
	label: string;
	description: string;
	required?: boolean;
}
type ConsentBannerLayout = "bottom-bar" | "bottom-left" | "bottom-right" | "center-modal";
type ConsentBannerTheme = "inherit" | "dark" | "light" | "custom";
interface ConsentBannerDesignConfig {
	layout?: ConsentBannerLayout;
	theme?: ConsentBannerTheme;
	backgroundColor?: string;
	textColor?: string;
	accentColor?: string;
	borderRadius?: number;
	acceptLabel?: string;
	rejectLabel?: string;
	showDeclineButton?: boolean;
}
interface ConsentBannerConfig {
	enabled?: boolean;
	autoDetectCategories?: boolean;
	bannerHeadline?: string;
	bannerText?: string;
	privacyPolicyUrl?: string;
	customCategories?: ConsentCategory[];
	design?: ConsentBannerDesignConfig;
}
interface CustomFontConfig {
	fontFamily: string;
	woff2Url: string;
	licenseWarrantyAccepted: boolean;
}
interface LocaleAlternate {
	locale: string;
	slug: string;
	url?: string;
	title?: string;
	isDefault?: boolean;
}
interface LocalizationConfig {
	defaultLocale: string;
	currentLocale: string;
	region?: string;
	alternates: LocaleAlternate[];
	autoDetectBrowser?: boolean;
}
type StudioSurfaceType = "website_home" | "landing_page" | "blog_article" | "blog_index" | "webapp_shell" | "creator_bio" | "local_business";
type PagePublishStatus = "draft" | "in_review" | "approved" | "scheduled" | "published" | "archived";
interface PageEditorialComment {
	id: string;
	authorId: string;
	authorName: string;
	authorRole: string;
	blockId?: string;
	comment: string;
	createdAt: string;
	resolved: boolean;
	resolvedBy?: string;
	resolvedAt?: string;
}
interface PageDocumentVersion {
	versionId: string;
	savedBy: string;
	savedByName: string;
	savedAt: string;
	note?: string;
	snapshot: {
		title: string;
		slug: string;
		metaDescription: string;
		blocks: BlockNode[];
		geoScore?: number;
		surfaceType?: StudioSurfaceType;
	};
}
interface PagePublishingControls {
	status: PagePublishStatus;
	publishAt?: string;
	unpublishAt?: string;
	isPasswordProtected?: boolean;
	passwordHash?: string;
	passwordHint?: string;
	robotsIndex: boolean;
	canonicalUrlOverride?: string;
	customCanonicalUrl?: string;
	redirects?: EdgeRedirectRule[];
}
interface EdgeRedirectRule {
	id: string;
	projectId: string;
	sourcePath: string;
	targetUrl: string;
	statusCode: 301 | 302;
	isActive: boolean;
	fromPath?: string;
	toUrl?: string;
}
interface SiteAssetBranding {
	logoUrl?: string;
	faviconUrl?: string;
	appleTouchIconUrl?: string;
	defaultOgImageUrl?: string;
}
type StudioThemePreset = "titanium" | "editorial" | "neon" | "terminal" | "solar" | "custom";
interface PageThemeConfig {
	preset: StudioThemePreset;
	bgCanvas?: string;
	bgSurface?: string;
	colorAccent?: string;
	colorText?: string;
	colorMuted?: string;
	fontFamily?: string;
}
interface PageWhitelabelConfig {
	hideBadge?: boolean;
	customFooterText?: string;
	customFooterLink?: string;
}
export interface PageDocument {
	id: string;
	tenantId: string;
	projectId: string;
	slug: string;
	title: string;
	metaDescription: string;
	surfaceType?: StudioSurfaceType;
	ogImage?: string;
	useOgImageAsBanner?: boolean;
	themeConfig?: PageThemeConfig;
	whitelabelConfig?: PageWhitelabelConfig;
	isCookieless: boolean;
	hasCustomScripts: boolean;
	consentConfig?: ConsentBannerConfig;
	customFont?: CustomFontConfig;
	geoScore?: number;
	locale?: string;
	localization?: LocalizationConfig;
	publishing?: PagePublishingControls;
	branding?: SiteAssetBranding;
	editorialComments?: PageEditorialComment[];
	versionHistory?: PageDocumentVersion[];
	blocks: BlockNode[];
	createdAt: string;
	updatedAt: string;
}
interface StudioBlockMetrics {
	blockId: string;
	blockType?: string;
	label?: string;
	clicks: number;
	uniqueClicks: number;
	ctr: number;
	conversions: number;
	conversionRate: number;
	revenueUsd?: number;
}
export interface StudioPageAnalytics {
	slug: string;
	tenantId?: string;
	range: string;
	totalPageviews: number;
	uniqueVisitors: number;
	averageDwellSeconds: number;
	bounceRate: number;
	overallCtr: number;
	blockMetrics: Record<string, StudioBlockMetrics>;
	topReferrers: Array<{
		source: string;
		count: number;
		percentage: number;
	}>;
	generatedAt: string;
}
interface MediaAssetMetadata {
	hash: string;
	filename: string;
	mimeType: string;
	sizeBytes: number;
	assetUrl: string;
	createdAt: string;
	tenantId?: string;
}
export interface MediaAssetUploadResponse {
	ok: boolean;
	data: MediaAssetMetadata;
	request_id?: string;
}
interface MediaAssetListResponse {
	ok: boolean;
	data: {
		assets: MediaAssetMetadata[];
		usedBytes: number;
		limitBytes: number;
		maxFileBytes: number;
	};
	request_id?: string;
}
interface StudioTemplateDefinition {
	id: string;
	name: string;
	category: string;
	badge: string;
	description: string;
	highlights?: string[];
	template: PageDocument;
}
type ApiKeyType = "rest" | "mcp" | "test";
type ApiKeyScope = "read:visibility" | "write:visibility" | "read:insights" | "execute:mcp" | "manage:webhooks";
export interface WorkspaceApiKey {
	id: string;
	organization_id: string;
	project_id?: string | null;
	name: string;
	key_prefix: string;
	type: ApiKeyType;
	scopes: ApiKeyScope[];
	rate_limit_rpm: number;
	last_used_at?: string | null;
	expires_at?: string | null;
	revoked_at?: string | null;
	created_by_user_id?: string | null;
	created_at: string;
	updated_at: string;
}
export interface CreateApiKeyInput {
	name: string;
	type: ApiKeyType;
	scopes: ApiKeyScope[];
	project_id?: string;
	expires_in_days?: number;
}
export interface CreateApiKeyResult {
	api_key: WorkspaceApiKey;
	raw_secret_key: string;
}
export type WebhookEventType = "visibility.sweep.completed" | "citation.detected" | "competitor.shift" | "telemetry.traffic.spike" | "atp.order.created" | "atp.order.reserved" | "atp.order.completed" | "atp.order.cancelled" | "atp.subscription.created" | "atp.subscription.cancelled" | "atp.subscription.renewed" | "insights.conversion.recorded" | "crawler.robots_violation";
export type WebhookPayloadFormat = "standard" | "slack" | "discord";
export interface WebhookEndpoint {
	id: string;
	organization_id: string;
	project_id?: string | null;
	name: string;
	url: string;
	secret: string;
	events: WebhookEventType[];
	format: WebhookPayloadFormat;
	is_active: boolean;
	consecutive_failures: number;
	last_delivery_at?: string | null;
	last_status_code?: number | null;
	created_by_user_id?: string | null;
	created_at: string;
	updated_at: string;
}
export interface CreateWebhookEndpointInput {
	name: string;
	url: string;
	events: WebhookEventType[];
	format?: WebhookPayloadFormat;
	project_id?: string;
}
export interface UpdateWebhookEndpointInput {
	name?: string;
	url?: string;
	events?: WebhookEventType[];
	format?: WebhookPayloadFormat;
	is_active?: boolean;
}
export interface WebhookDelivery {
	id: string;
	endpoint_id: string;
	event_id: string;
	event_type: WebhookEventType;
	payload_snapshot: string;
	status_code?: number | null;
	duration_ms: number;
	attempts: number;
	error_message?: string | null;
	status: "pending" | "delivered" | "failed" | "retrying";
	next_retry_at?: string | null;
	created_at: string;
}
export interface WebhookEventEnvelope<T = Record<string, unknown>> {
	id: string;
	object: "event";
	type: WebhookEventType;
	created_at: string;
	organization_id: string;
	project_id?: string;
	data: T;
}
type DeploymentStatus = "queued" | "building" | "deploying" | "ready" | "failed" | "cancelled";
interface SiteDeployment {
	id: string;
	projectId: string;
	tenantId: string;
	subdomain: string;
	fullEdgeUrl: string;
	customDomain?: string;
	status: DeploymentStatus;
	commitHash?: string;
	pageCount: number;
	totalSizeBytes: number;
	deployedAt?: string;
	createdAt: string;
	updatedAt: string;
	errorMessage?: string;
}
type SslStatus = "pending" | "validating" | "active" | "expired" | "error";
type DnsRecordType = "A" | "AAAA" | "CNAME" | "TXT" | "MX";
interface DnsVerificationRecord {
	type: DnsRecordType;
	name: string;
	value: string;
	ttl?: number;
	status: "pending" | "verified" | "failed";
}
interface CustomDomainRecord {
	id: string;
	projectId: string;
	tenantId: string;
	hostname: string;
	apexDomain: string;
	isApex: boolean;
	cnameTarget: string;
	sslStatus: SslStatus;
	verificationRecords: DnsVerificationRecord[];
	createdAt: string;
	verifiedAt?: string;
	lastCheckedAt?: string;
}
type FormFieldType = "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio" | "date";
interface FormFieldDefinition {
	id: string;
	name: string;
	label: string;
	type: FormFieldType;
	placeholder?: string;
	required: boolean;
	options?: Array<{
		label: string;
		value: string;
	}>;
	helpText?: string;
}
interface FormSchema {
	id: string;
	projectId: string;
	tenantId: string;
	name: string;
	fields: FormFieldDefinition[];
	submitButtonText: string;
	successMessage: string;
	emailNotificationsEnabled: boolean;
	targetEmail?: string;
	discordWebhookUrl?: string;
	slackWebhookUrl?: string;
	createdAt: string;
	updatedAt: string;
}
interface StoredFormSubmission {
	id: string;
	formId: string;
	projectId: string;
	tenantId: string;
	submittedData: Record<string, unknown>;
	visitorCountry?: string;
	dwellTimeMs?: number;
	isSpamRejected: boolean;
	spamReason?: string;
	createdAt: string;
}
interface BookingScheduleConfig {
	id: string;
	projectId: string;
	tenantId: string;
	name: string;
	timezone: string;
	slotDurationMinutes: number;
	bufferMinutes: number;
	availableDaysOfWeek: number[];
	startHourUtc: number;
	endHourUtc: number;
	targetEmail?: string;
	discordWebhookUrl?: string;
	slackWebhookUrl?: string;
	createdAt: string;
	updatedAt: string;
}
export type StudioExportFormat = "markdown" | "wxr" | "ast" | "html" | "schema" | "llms";
export interface StudioExportResult {
	format: StudioExportFormat;
	filename: string;
	mimeType: string;
	content: string;
}
export interface HeadlessCmsPagePayload {
	id: string;
	title: string;
	slug: string;
	metaDescription: string;
	surfaceType: StudioSurfaceType;
	locale: string;
	geoScore?: number;
	publishedAt: string;
	updatedAt: string;
	status: PagePublishStatus;
	isCookieless: boolean;
	socialCardUrl: string;
	canonicalUrl: string;
	sitemapUrl: string;
	rssUrl: string;
	llmsUrl: string;
	blocks: BlockNode[];
	schemaGraph: Record<string, unknown>;
	html: string;
	markdown: string;
}
interface ApiClientOptions {
	baseUrl?: string;
	fetch?: typeof fetch;
	activeOrganizationId?: string | null;
	apiKey?: string | null;
}
export declare class ApiError extends Error {
	readonly code: string;
	readonly status: number;
	readonly requestId?: string | undefined;
	readonly details?: unknown;
	constructor(code: string, message: string, status: number, requestId?: string | undefined, details?: unknown);
}
declare class ApiClient {
	private readonly baseUrl;
	private readonly fetchFn;
	private activeOrganizationId;
	private apiKey;
	constructor(options?: ApiClientOptions);
	setApiKey(apiKey: string | null): void;
	getApiKey(): string | null;
	setActiveOrganizationId(orgId: string | null): void;
	getActiveOrganizationId(): string | null;
	getBaseUrl(): string;
	/**
	 * Resolves a media asset URL (e.g. /v1/studio/assets/:hash) against the API base URL.
	 * If the URL is already absolute (http://, https://, data:), it is returned untouched.
	 */
	resolveAssetUrl(url?: string | null): string;
	private request;
	private requestText;
	getHealth(): Promise<HealthResponse>;
	signup(input: SignupInput): Promise<AuthResponse>;
	login(input: LoginInput): Promise<AuthResponse>;
	logout(): Promise<void>;
	getMe(): Promise<AuthMeResponse>;
	getPolicyHistory(): Promise<PolicyHistoryResponse>;
	/** Records agreement to the version the user was shown. Fails with POLICY_CHANGED if a newer one is out. */
	acceptPolicies(releaseId: string): Promise<PolicyHistoryResponse>;
	/** What deleting the account would delete, and anything that must be done first. */
	getAccountDeletionSummary(): Promise<AccountDeletionSummary>;
	/** Permanently deletes the signed-in account and the workspaces only this person uses. */
	deleteAccount(input: DeleteAccountInput): Promise<{
		success: true;
		deleted_workspaces: {
			id: string;
			name: string;
		}[];
	}>;
	getDpaStatus(orgId: string): Promise<DpaStatusResponse>;
	/** Records that the signer accepted the current DPA for the workspace. Needs the owner or admin role. */
	acceptDpa(orgId: string, input: AcceptDpaInput): Promise<DpaStatusResponse>;
	updateProfile(input: {
		name?: string;
		country_code?: string;
	}): Promise<{
		user: User;
	}>;
	requestEmailChange(newEmail: string): Promise<{
		success: boolean;
		message: string;
	}>;
	confirmEmailChange(newEmail: string, otp: string): Promise<{
		success: boolean;
		email: string;
		message: string;
	}>;
	getOAuthStartUrl(provider: "google" | "github", options?: {
		ageConfirmed?: boolean;
		redirectTo?: string;
	}): string;
	verifyEmail(token: string): Promise<{
		success: boolean;
		message: string;
	}>;
	resendVerification(email: string): Promise<{
		success: boolean;
		message: string;
	}>;
	requestRecovery(email: string): Promise<{
		success: boolean;
		message: string;
	}>;
	resetPassword(token: string, newPassword: string): Promise<{
		success: boolean;
		message: string;
	}>;
	listOrganizations(): Promise<Organization[]>;
	createOrganization(input: CreateOrganizationInput): Promise<Organization>;
	getOrganization(orgId: string): Promise<Organization>;
	updateOrganization(orgId: string, input: UpdateOrganizationInput): Promise<Organization>;
	deleteOrganization(orgId: string, confirm: string): Promise<{
		success: boolean;
		deleted_id: string;
	}>;
	listMembers(orgId: string): Promise<OrganizationMember[]>;
	inviteMember(orgId: string, input: InviteMemberInput): Promise<OrganizationMember>;
	updateMemberRole(orgId: string, memberId: string, input: UpdateMemberRoleInput): Promise<OrganizationMember>;
	removeMember(orgId: string, memberId: string): Promise<void>;
	exportWorkspaceData(orgId: string): Promise<{
		export: Record<string, unknown>;
	}>;
	exportWorkspaceDataCsv(orgId: string): Promise<string>;
	listProjects(orgId?: string): Promise<Project[]>;
	createProject(input: CreateProjectInput, orgId?: string): Promise<Project>;
	getProject(projectId: string, orgId?: string): Promise<Project>;
	updateProject(projectId: string, input: UpdateProjectInput, orgId?: string): Promise<Project>;
	deleteProject(projectId: string, orgId?: string): Promise<{
		success: boolean;
		deleted_id: string;
	}>;
	listAIPrompts(projectId: string, category?: string, orgId?: string): Promise<AIPrompt[]>;
	createAIPrompt(input: CreatePromptInput, orgId?: string): Promise<AIPrompt>;
	deleteAIPrompt(promptId: string, orgId?: string): Promise<void>;
	updateAIPrompt(promptId: string, input: Partial<Pick<CreatePromptInput, "promptText" | "category" | "schedule">> & {
		active?: boolean;
	}, orgId?: string): Promise<AIPrompt>;
	runAICheck(input: RunCheckInput, orgId?: string): Promise<MultiEngineComparison>;
	listAIRuns(projectId: string, orgId?: string): Promise<AIPromptRun[]>;
	getAIRunDetails(runId: string, orgId?: string): Promise<MultiEngineComparison>;
	getAIMetrics(projectId: string, orgId?: string): Promise<AIVisibilityMetrics>;
	listAIRecommendations(projectId: string, orgId?: string): Promise<AIRecommendation[]>;
	updateAIRecommendation(recommendationId: string, input: UpdateRecommendationInput, orgId?: string): Promise<void>;
	auditDomain(input: AuditDomainInput, orgId?: string): Promise<DomainAuditResult>;
	getAIProviderStatus(orgId?: string): Promise<AIProviderStatus>;
	getAIMetricsHistory(projectId: string, range?: "7d" | "30d" | "90d", orgId?: string): Promise<AIVisibilityMetricsHistory>;
	getSchedulerStatus(orgId?: string): Promise<SchedulerStatus>;
	triggerScheduler(input?: TriggerSchedulerInput, orgId?: string): Promise<{
		success: boolean;
		log: AICronLog;
		durationMs: number;
	}>;
	listCompetitors(projectId: string, orgId?: string): Promise<AICompetitor[]>;
	addCompetitor(input: AddCompetitorInput, orgId?: string): Promise<AICompetitor>;
	deleteCompetitor(competitorId: string, orgId?: string): Promise<void>;
	getCompetitorGapIntelligence(projectId: string, orgId?: string): Promise<CompetitorGapIntelligence>;
	getSubscription(orgId?: string, options?: {
		sync?: boolean;
	}): Promise<SubscriptionDetailsResponse>;
	createCheckoutSession(input: CreateCheckoutSessionInput): Promise<CreateCheckoutSessionResponse>;
	createTopUpCheckoutSession(input: CreateTopUpCheckoutInput): Promise<CreateCheckoutSessionResponse>;
	createCustomerPortalSession(input: CreateCustomerPortalInput): Promise<CreateCustomerPortalResponse>;
	activateEvaluationPass(orgId?: string): Promise<SubscriptionDetailsResponse>;
	mockActivatePlan(organizationId: string, planId: SubscriptionPlanId, status?: SubscriptionStatus): Promise<SubscriptionDetailsResponse>;
	switchPlan(organizationId: string, planId: SubscriptionPlanId): Promise<SubscriptionDetailsResponse>;
	getInsightsRealtime(projectId: string, window?: "1h" | "24h"): Promise<RealtimePulseResponse>;
	getInsightsMetrics(projectId: string, range?: "24h" | "7d" | "30d"): Promise<InsightsMetricsResponse>;
	getInsightsCrawlers(projectId: string, range?: "24h" | "7d" | "30d"): Promise<{
		totalRequests: number;
		violationCount: number;
		markdownRequests: number;
		byOperator: Array<{
			operator: string;
			botName: string;
			requests: number;
			violations: number;
		}>;
		recentLogs: Array<{
			id: string;
			hostname: string;
			botName: string;
			operator: string;
			path: string;
			statusCode: number;
			directiveStatus: "allowed" | "violation" | "blocked";
			acceptMarkdown: boolean;
			createdAt: string;
		}>;
	}>;
	getPrivacySettings(projectId: string): Promise<PrivacySettingsResponse>;
	updatePrivacySettings(projectId: string, input: {
		retention_days?: number;
		collection_mode?: "essential" | "standard" | "advanced";
		privacy_mode?: "stateless" | "strict";
	}): Promise<PrivacySettingsResponse>;
	/** Creates or replaces the project's Insights proxy token. The token is returned only this once. */
	createInsightsProxyToken(projectId: string): Promise<InsightsProxyTokenResponse>;
	revokeInsightsProxyToken(projectId: string): Promise<void>;
	deleteAnalyticsData(projectId: string, confirmDomain: string): Promise<DeleteAnalyticsDataResponse>;
	getInsightsGoals(projectId: string, range?: "24h" | "7d" | "30d"): Promise<InsightsGoalsResponse>;
	getInsightsFriction(projectId: string, range?: "24h" | "7d" | "30d"): Promise<InsightsFrictionResponse>;
	getInsightsPromptAttribution(projectId: string, range?: "24h" | "7d" | "30d"): Promise<InsightsPromptAttributionResponse>;
	exportInsightsCampaignsCsv(projectId: string, range?: "24h" | "7d" | "30d"): Promise<string>;
	listInsightsShareLinks(projectId: string): Promise<InsightsShareLinksResponse>;
	createInsightsShareLink(projectId: string): Promise<CreateInsightsShareLinkResponse>;
	revokeInsightsShareLink(projectId: string, shareId: string): Promise<{
		revoked: boolean;
		id: string;
	}>;
	getPublicSharedInsights(token: string, range?: "24h" | "7d" | "30d"): Promise<{
		domain: string;
		range: "24h" | "7d" | "30d";
		metrics: InsightsMetricsResponse;
	}>;
	collectEvent(payload: CollectEventPayload): Promise<{
		success: boolean;
		ok: boolean;
	}>;
	getPublicAuditClaimInfo(token: string): Promise<ClaimInfoResponse>;
	claimPublicAudit(input: ClaimAuditInput): Promise<ClaimAuditResponse>;
	submitPublicInquiry(input: PublicInquiryInput): Promise<PublicInquiryResponse>;
	listApiKeys(orgId?: string): Promise<WorkspaceApiKey[]>;
	createApiKey(input: CreateApiKeyInput, orgId?: string): Promise<CreateApiKeyResult>;
	revokeApiKey(keyId: string, orgId?: string): Promise<{
		success: boolean;
		revoked_id: string;
	}>;
	listWebhooks(orgId?: string): Promise<WebhookEndpoint[]>;
	createWebhook(input: CreateWebhookEndpointInput, orgId?: string): Promise<{
		endpoint: WebhookEndpoint;
	}>;
	updateWebhook(webhookId: string, input: UpdateWebhookEndpointInput, orgId?: string): Promise<{
		endpoint: WebhookEndpoint;
	}>;
	deleteWebhook(webhookId: string, orgId?: string): Promise<{
		success: boolean;
		deleted_id: string;
	}>;
	testWebhook(webhookId: string, orgId?: string): Promise<{
		result: {
			success: boolean;
			status_code?: number;
			duration_ms?: number;
			error?: string;
		};
	}>;
	listWebhookDeliveries(webhookId: string, orgId?: string): Promise<WebhookDelivery[]>;
	getStudioHeadlessPage(slugOrId: string, orgId?: string): Promise<HeadlessCmsPagePayload>;
	importStudioHeadlessContent(input: {
		content: string;
		format?: string;
		tenantId?: string;
		projectId?: string;
		slug?: string;
	}, orgId?: string): Promise<{
		document: PageDocument;
		blockCount: number;
		format: string;
	}>;
	getStudioManifest(params?: {
		domain?: string;
		brand?: string;
		slug?: string;
	}): Promise<{
		domain: string;
		brandName: string;
		llmsTxt: string;
		llmsFullTxt: string;
		schemaGraph: unknown;
		pages: unknown[];
		catalog: unknown[];
	}>;
	getStudioAnalytics(slug: string, rangeOrOptions?: string | {
		range?: string;
		blockIds?: string[];
		orgId?: string;
	}, orgId?: string): Promise<StudioPageAnalytics>;
	uploadStudioMediaAsset(file: {
		name: string;
		type: string;
		base64: string;
		sizeBytes?: number;
	}, orgId?: string): Promise<MediaAssetUploadResponse>;
	listStudioMediaAssets(orgId?: string): Promise<MediaAssetListResponse["data"]>;
	/** Fails with ASSET_IN_USE while a published site shows the file, unless `force` is set. */
	deleteStudioMediaAsset(hash: string, options?: {
		force?: boolean;
		orgId?: string;
	}): Promise<void>;
	listStudioTemplates(params?: {
		projectId?: string;
		surface?: "studio" | "claim";
		orgId?: string;
	}): Promise<StudioTemplateDefinition[]>;
	runStudioReadinessWizard(payload: {
		brandName: string;
		domain: string;
		surfaceType?: string;
		description?: string;
		keyUrls?: Array<{
			label: string;
			url: string;
		}>;
		projectId?: string;
		tenantId?: string;
	}): Promise<{
		brandName: string;
		domain: string;
		llmsTxt: string;
		schemaJsonLd: Record<string, unknown>;
		contentSignalPolicy?: string;
		robotsTxtSnippet?: string;
		lint: {
			passed: string[];
			warnings: string[];
		};
		crawlAudit?: DomainAuditResult | null;
		synthesis_mode: "workers-ai" | "deterministic";
	}>;
	getAtpInventory(sku?: string, headersInit?: HeadersInit): Promise<AtpInventoryResponse>;
	reserveAtpOrder(input: AtpReserveRequest, headersInit?: HeadersInit): Promise<AtpReserveResponse>;
	getAtpReservation(reservationId: string, headersInit?: HeadersInit): Promise<AtpReserveResponse>;
	createCommerceCheckoutSession(input: {
		reservation_id?: string;
		items?: Array<{
			sku: string;
			quantity: number;
		}>;
	}, headersInit?: HeadersInit): Promise<{
		ok: boolean;
		data?: {
			session_id: string;
			checkout_url: string;
			reservation_id?: string;
		};
		error?: {
			message: string;
		};
	}>;
	listCommerceProducts(orgId?: string, projectId?: string): Promise<Array<{
		id: string;
		organization_id: string;
		project_id: string | null;
		sku: string;
		title: string;
		description: string | null;
		unit_price_cents: number;
		currency: string;
		stock: number;
		status: "active" | "low_stock" | "draft";
		agent_purchase_enabled: boolean;
		checkout_url: string | null;
		created_at: string;
		updated_at: string;
	}>>;
	createCommerceProduct(input: {
		sku: string;
		title: string;
		description?: string;
		unit_price_cents: number;
		currency?: string;
		stock: number;
		status?: "active" | "low_stock" | "draft";
		agent_purchase_enabled?: boolean;
		checkout_url?: string;
		project_id?: string;
	}, orgId?: string): Promise<{
		id: string;
		organization_id: string;
		project_id: string | null;
		sku: string;
		title: string;
		description: string | null;
		unit_price_cents: number;
		currency: string;
		stock: number;
		status: "active" | "low_stock" | "draft";
		agent_purchase_enabled: boolean;
		checkout_url: string | null;
		created_at: string;
		updated_at: string;
	}>;
	deleteCommerceProduct(productId: string, orgId?: string): Promise<void>;
	getFormSubmissions(projectId: string, includeSpam?: boolean, orgId?: string): Promise<StoredFormSubmission[]>;
	getFormSchemas(projectId: string, orgId?: string): Promise<FormSchema[]>;
	saveFormSchema(input: {
		projectId: string;
		tenantId?: string;
		name: string;
		targetEmail?: string;
		discordWebhookUrl?: string;
		slackWebhookUrl?: string;
		fields?: any[];
	}, orgId?: string): Promise<{
		schema: FormSchema;
	}>;
	getBookingReservations(projectId?: string, orgId?: string): Promise<Array<{
		id: string;
		attendeeName: string;
		attendeeEmail: string;
		slotStart: string;
		slotEnd: string;
		notes?: string;
		status: string;
	}>>;
	getBookingSchedules(projectId: string, orgId?: string): Promise<BookingScheduleConfig[]>;
	saveBookingSchedule(input: Partial<BookingScheduleConfig> & {
		projectId: string;
		name: string;
	}, orgId?: string): Promise<{
		schedule: BookingScheduleConfig;
	}>;
	listDeployments(tenantId?: string): Promise<{
		deployments: SiteDeployment[];
	}>;
	deploySite(input: {
		subdomain: string;
		projectId: string;
		tenantId?: string;
		customDomain?: string;
		document: any;
	}, orgId?: string): Promise<{
		ok: boolean;
		data: SiteDeployment;
	}>;
	deleteDeployment(id: string, tenantId?: string): Promise<{
		ok: boolean;
	}>;
	checkSubdomainAvailability(slug: string): Promise<{
		available: boolean;
		slug: string;
		reason?: string;
		edgeUrl?: string;
	}>;
	listCustomDomains(projectId: string, orgId?: string): Promise<{
		domains: CustomDomainRecord[];
	}>;
	addCustomDomain(projectIdOrInput: string | {
		projectId: string;
		hostname: string;
		tenantId?: string;
	}, hostname?: string, orgId?: string): Promise<CustomDomainRecord>;
	verifyCustomDomain(idOrInput: string | {
		domainId?: string;
		id?: string;
		hostname?: string;
		projectId?: string;
		tenantId?: string;
	}, hostname?: string, orgId?: string): Promise<CustomDomainRecord>;
	deleteCustomDomain(domainId: string, orgId?: string): Promise<{
		ok: boolean;
	}>;
	getBenchmarkCorridor(category: string): Promise<any>;
	getBenchmarkDriftAlerts(projectId: string): Promise<{
		alerts: any[];
	}>;
	triggerBenchmarkSweep(input: {
		projectId?: string;
		project_id?: string;
		category?: string;
	}): Promise<any>;
}
export interface DigiWebscapeOptions {
	apiKey?: string;
	organizationId?: string;
	baseUrl?: string;
	fetch?: typeof fetch;
}
export type MCPClientTarget = "claude" | "cursor" | "cline" | "generic";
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
	getMetricsHistory(projectId: string, range?: "7d" | "30d" | "90d"): Promise<AIVisibilityMetricsHistory>;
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
	getRealtime(projectId: string, window?: "1h" | "24h"): Promise<RealtimePulseResponse>;
	getMetrics(projectId: string, range?: "24h" | "7d" | "30d"): Promise<InsightsMetricsResponse>;
	getPrivacySettings(projectId: string): Promise<PrivacySettingsResponse>;
	updatePrivacySettings(projectId: string, input: {
		retention_days?: number;
		collection_mode?: "essential" | "standard" | "advanced";
		privacy_mode?: "stateless" | "strict";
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
		format?: "markdown" | "wxr" | "ast" | "json";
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
	 * Uploads an asset (WebP, PNG, JPEG, GIF, WOFF2) to self-hosted, content-addressable storage.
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

export {};
