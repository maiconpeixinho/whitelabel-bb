import type { FaqItem, LegalDocument, SiteDeployConfig } from "./schema.ts";

export interface HousingSeo {
	title: string;
	description: string;
	ogTitle: string;
	ogDescription: string;
}

export interface HousingTownPage {
	slug: string;
	name: string;
	navLabel: string;
	seo: HousingSeo;
	eyebrow: string;
	headline: string;
	intro: string;
	directionFromBigCedar: string;
	directionFromPalo: string;
	housingNotes: string;
	practicalNotes: Array<string>;
	faqs: Array<FaqItem>;
	llmsSummary: string;
}

export interface HousingContentPage {
	slug: string;
	navLabel: string;
	seo: HousingSeo;
	eyebrow: string;
	headline: string;
	intro: string;
	sections: Array<{ heading: string; body: string; bullets?: Array<string> }>;
	faqs: Array<FaqItem>;
	llmsSummary: string;
}

export interface HousingSiteConfig {
	template: "housing";
	slug: string;
	workerName: string;
	primaryDomain?: string;
	customDomains?: Array<string>;
	lastModified?: string;
	deploy: SiteDeployConfig;
	brand: {
		name: string;
		shortMark: string;
		tagline: string;
		regionLabel: string;
		contactEmail: string;
		responseSla: string;
	};
	theme: {
		accent: string;
		accentHover: string;
		accentInk: string;
		accentOnLight?: string;
		surfaceDark: string;
		surfaceDarkElevated: string;
	};
	seo: HousingSeo & {
		ogImagePath: string;
		canonicalUrl?: string;
	};
	crossLinks?: Array<{ label: string; href: string }>;
	hero: {
		eyebrow: string;
		headline: string;
		subheadline: string;
		ctaLabel: string;
		microcopy: string;
		metrics: Array<{ value: string; label: string }>;
		highlights: Array<{ label: string; value: string }>;
	};
	leadForm: {
		namePlaceholder: string;
		phonePlaceholder: string;
		emailPlaceholder: string;
		notePlaceholder: string;
		employerPlaceholder: string;
		stayLengthOptions: Array<string>;
		partySizeOptions: Array<string>;
		budgetOptions: Array<string>;
		areaOptions: Array<string>;
		jobSiteOptions: Array<string>;
		needOptions: Array<string>;
		consentText: string;
	};
	providerForm: {
		namePlaceholder: string;
		companyPlaceholder: string;
		phonePlaceholder: string;
		emailPlaceholder: string;
		townsPlaceholder: string;
		notePlaceholder: string;
		propertyTypeOptions: Array<string>;
		consentText: string;
		ctaLabel: string;
	};
	notFound: {
		title: string;
		description: string;
		heading: string;
		body: string;
	};
	disclaimer: string;
	sources: Array<{ label: string; href: string }>;
	towns: Array<HousingTownPage>;
	guidePage: HousingContentPage;
	providerPage: HousingContentPage;
	privacyPage: HousingContentPage & { legal: LegalDocument };
	faqSection: {
		eyebrow: string;
		heading: string;
		items: Array<FaqItem>;
	};
	workflowSection: {
		eyebrow: string;
		heading: string;
		subheading: string;
		steps: Array<{ number: string; title: string; description: string }>;
	};
	optionsSection: {
		eyebrow: string;
		heading: string;
		subheading: string;
		items: Array<{ title: string; description: string }>;
	};
	footerCta: {
		eyebrow: string;
		heading: string;
		subheading: string;
		ctaLabel: string;
	};
}
