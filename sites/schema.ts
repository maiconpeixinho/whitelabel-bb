export type EquipmentIconId = "fencing" | "mats" | "light-tower";

export interface EquipmentCard {
	id: string;
	category: string;
	name: string;
	icon: EquipmentIconId;
	summary: string;
	specs: Array<{ label: string; value: string }>;
	idealFor: Array<string>;
	availabilityTag: string;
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
