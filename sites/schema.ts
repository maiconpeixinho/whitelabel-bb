export type EquipmentIconId =
	| "fencing"
	| "mats"
	| "light-tower"
	| "generator"
	| "lift"
	| "telehandler"
	| "container"
	| "toilet"
	| "dumpster";

export interface SiteDeployConfig {
	d1DatabaseId: string;
	d1DatabaseName: string;
	migrationsDir: string;
	leadAlertFrom: string;
	leadAlertFromName: string;
}

export interface EquipmentCard {
	id: string;
	category: string;
	name: string;
	icon: EquipmentIconId;
	summary: string;
	specs: Array<{ label: string; value: string }>;
	idealFor: Array<string>;
	availabilityTag: string;
	/** Optional dedicated page slug (without leading slash), e.g. "temporary-fencing-rental" */
	pageSlug?: string;
}

export interface WorkflowStep {
	number: string;
	title: string;
	description: string;
	detail: string;
}

export interface IndustryItem {
	title: string;
	description: string;
	typicalPackage: string;
}

export interface FaqItem {
	question: string;
	answer: string;
}

export interface LegalDocument {
	title: string;
	effectiveDate: string;
	sections: Array<{ heading: string; body: string }>;
}

export interface ServiceAreaCity {
	name: string;
	state: string;
	role: string;
	highlights: string;
}

export interface ServiceAreaConfig {
	regionName: string;
	shortLabel: string;
	states: Array<string>;
	counties: Array<string>;
	coreCities: Array<ServiceAreaCity>;
	corridors: Array<string>;
	dispatchSummary: string;
	/** Optional dedicated service-area page slug (without leading slash) */
	pageSlug?: string;
}

export type ServicePageKind = "equipment" | "service-area";

export interface ServicePageSpecRow {
	label: string;
	value: string;
	note?: string;
}

export interface ServicePageUseCase {
	title: string;
	description: string;
	typicalOrder: string;
}

export interface ServicePageConfig {
	/** URL slug without leading/trailing slash, e.g. "temporary-fencing-rental" */
	slug: string;
	kind: ServicePageKind;
	/** Short label for breadcrumbs, nav links, and cross-links */
	navLabel: string;
	/** Optional equipment diagram shown in the hero card */
	icon?: EquipmentIconId;
	/** Optional default equipment_interest tag automatically sent on email form submit */
	defaultEquipmentInterest?: string;
	seo: {
		title: string;
		description: string;
		ogTitle: string;
		ogDescription: string;
	};
	hero: {
		eyebrow: string;
		headline: string;
		/** Concise answer-first summary for busy PMs and AI search citations */
		answerSummary: string;
		ctaLabel: string;
		highlights: Array<{ value: string; label: string }>;
	};
	specsSection: {
		eyebrow: string;
		heading: string;
		subheading: string;
		rows: Array<ServicePageSpecRow>;
	};
	useCasesSection: {
		eyebrow: string;
		heading: string;
		subheading: string;
		items: Array<ServicePageUseCase>;
	};
	localDispatchSection: {
		eyebrow: string;
		heading: string;
		body: string;
		bullets: Array<string>;
	};
	faqs: Array<FaqItem>;
	/** Concise factual summary surfaced in /llms.txt */
	llmsSummary: string;
}

export interface SiteConfig {
	/** Unique slug stored in D1 `site_slug` and used to select this site at build/deploy time. */
	slug: string;
	/** Cloudflare Worker name (used for `<workerName>.<subdomain>.workers.dev`). */
	workerName: string;
	/** Primary apex domain (e.g. `qcjobsiterentals.com`) used for canonical URLs, sitemaps, and `www` -> apex 301 redirects. */
	primaryDomain?: string;
	/** Optional custom domains to bind when ready (leave empty for free `*.workers.dev`). */
	customDomains?: Array<string>;
	/** ISO date (`YYYY-MM-DD`) used for `<lastmod>` in `/sitemap.xml`. */
	lastModified?: string;

	brand: {
		name: string;
		shortMark: string;
		tagline: string;
		regionLabel: string;
		contactEmail: string;
		responseSla: string;
		logo?: {
			src: string;
			webpSrc?: string;
			lightSrc?: string;
			alt: string;
			width: number;
			height: number;
		};
		favicon?: {
			pngSrc: string;
			appleTouchIconSrc?: string;
		};
	};

	theme: {
		accent: string;
		accentHover: string;
		accentInk: string;
		accentOnLight?: string;
		surfaceDark: string;
		surfaceDarkElevated: string;
	};

	seo: {
		title: string;
		description: string;
		ogTitle: string;
		ogDescription: string;
		ogImagePath: string;
		canonicalUrl?: string;
		twitterHandle?: string;
	};

	/** Optional regional service-area metadata used in homepage copy, JSON-LD `areaServed`, and `/llms.txt`. */
	serviceArea?: ServiceAreaConfig;

	/** Optional dedicated offering & local landing pages pre-rendered at build time as static HTML. */
	servicePages?: Array<ServicePageConfig>;

	analytics?: {
		/** Optional PostHog project API key (phc_...) */
		posthogKey?: string;
		/** Optional PostHog API host (defaults to https://us.i.posthog.com) */
		posthogHost?: string;
		/** Optional Microsoft Clarity project ID */
		clarityId?: string;
	};

	hero: {
		eyebrow: string;
		headline: string;
		subheadline: string;
		emailPlaceholder: string;
		ctaLabel: string;
		microcopy: string;
		metrics: Array<{ value: string; label: string }>;
		readinessCard: {
			title: string;
			subtitle: string;
			rows: Array<{ label: string; value: string; status?: string }>;
			footerNote: string;
		};
	};

	leadForm: {
		namePlaceholder: string;
		phonePlaceholder: string;
		emailPlaceholder: string;
		locationPlaceholder: string;
		notePlaceholder: string;
		equipmentOptions: Array<string>;
		timingOptions: Array<string>;
		consentText: string;
	};

	/** Optional per-site Worker/D1/email settings. Omitted sites keep the original shared defaults. */
	deploy?: SiteDeployConfig;

	notFound: {
		title: string;
		description: string;
		heading: string;
		body: string;
	};

	disclaimer: string;

	signupFollowUp: {
		confirmedTitle: string;
		confirmedSubtitle: string;
		chipsPrompt: string;
		chips: Array<string>;
		notePlaceholder: string;
		saveLabel: string;
		savedMessage: string;
	};

	equipmentSection: {
		eyebrow: string;
		heading: string;
		subheading: string;
		items: Array<EquipmentCard>;
	};

	workflowSection: {
		eyebrow: string;
		heading: string;
		subheading: string;
		steps: Array<WorkflowStep>;
	};

	industriesSection: {
		eyebrow: string;
		heading: string;
		subheading: string;
		items: Array<IndustryItem>;
	};

	faqSection: {
		eyebrow: string;
		heading: string;
		items: Array<FaqItem>;
	};

	footerCta: {
		eyebrow: string;
		heading: string;
		subheading: string;
		ctaLabel: string;
	};

	legal: {
		privacy: LegalDocument;
		terms: LegalDocument;
	};
}
