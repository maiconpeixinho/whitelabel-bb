import type { ServicePageConfig, SiteConfig } from "../../sites/schema.ts";

export function resolveCanonicalBaseUrl(
	site: {
		seo: { canonicalUrl?: string };
		primaryDomain?: string;
		workerName: string;
	},
	fallbackOrigin?: string,
): string {
	if (site.seo.canonicalUrl) {
		return site.seo.canonicalUrl.replace(/\/+$/, "");
	}
	if (site.primaryDomain) {
		return `https://${site.primaryDomain.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
	}
	if (fallbackOrigin) {
		return fallbackOrigin.replace(/\/+$/, "");
	}
	return `https://${site.workerName}.workers.dev`;
}

export function resolvePrimaryDomain(site: {
	primaryDomain?: string;
	seo: { canonicalUrl?: string };
}): string | null {
	if (site.primaryDomain) {
		return site.primaryDomain
			.trim()
			.toLowerCase()
			.replace(/^https?:\/\//, "")
			.replace(/^www\./, "")
			.replace(/\/.*$/, "");
	}
	if (site.seo.canonicalUrl) {
		try {
			return new URL(site.seo.canonicalUrl).hostname.toLowerCase().replace(/^www\./, "");
		} catch {
			return null;
		}
	}
	return null;
}

export function resolveAbsoluteAssetUrl(assetPath: string, baseUrl: string): string {
	if (assetPath.startsWith("https://") || assetPath.startsWith("http://")) {
		return assetPath;
	}
	const path = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
	return `${baseUrl}${path}`;
}

const US_STATE_NAMES: Record<string, string> = {
	IA: "Iowa",
	IL: "Illinois",
};

export interface AreaServedPlace {
	"@type": "City" | "AdministrativeArea" | "State";
	name: string;
}

export function buildAreaServedList(site: SiteConfig): Array<AreaServedPlace> {
	if (!site.serviceArea) {
		return [
			{
				"@type": "AdministrativeArea",
				name: site.brand.regionLabel,
			},
		];
	}

	const entries: Array<AreaServedPlace> = [
		{
			"@type": "AdministrativeArea",
			name: site.serviceArea.regionName,
		},
		...site.serviceArea.states.map((stateCode) => ({
			"@type": "State" as const,
			name: US_STATE_NAMES[stateCode.toUpperCase()] ?? stateCode,
		})),
		...site.serviceArea.coreCities.map((city) => ({
			"@type": "City" as const,
			name: `${city.name}, ${city.state}`,
		})),
		...site.serviceArea.counties.map((county) => ({
			"@type": "AdministrativeArea" as const,
			name: county,
		})),
	];

	return entries;
}

export interface OrganizationJsonLd {
	"@context": "https://schema.org";
	"@type": "Organization";
	"@id": string;
	name: string;
	url: string;
	email: string;
	description: string;
	slogan: string;
	image: string;
	logo?: string;
	knowsAbout: Array<string>;
	areaServed: Array<AreaServedPlace>;
	contactPoint: {
		"@type": "ContactPoint";
		contactType: "sales";
		email: string;
		availableLanguage: Array<string>;
		areaServed?: Array<string>;
	};
}

export interface WebSiteJsonLd {
	"@context": "https://schema.org";
	"@type": "WebSite";
	"@id": string;
	url: string;
	name: string;
	description: string;
	inLanguage: string;
	publisher: {
		"@id": string;
	};
}

export interface WebPageJsonLd {
	"@context": "https://schema.org";
	"@type": "WebPage";
	"@id": string;
	url: string;
	name: string;
	description: string;
	inLanguage: string;
	isPartOf: {
		"@id": string;
	};
	about: {
		"@id": string;
	};
	dateModified?: string;
	speakable: {
		"@type": "SpeakableSpecification";
		cssSelector: Array<string>;
	};
}

export interface ServiceJsonLd {
	"@context": "https://schema.org";
	"@type": "Service";
	"@id": string;
	name: string;
	serviceType: string;
	description: string;
	url?: string;
	image?: string;
	provider: {
		"@id": string;
		"@type": "Organization";
		name: string;
		url: string;
	};
	areaServed?: Array<AreaServedPlace>;
	availableChannel?: {
		"@type": "ServiceChannel";
		serviceUrl: string;
	};
	additionalProperty?: Array<{
		"@type": "PropertyValue";
		name: string;
		value: string;
	}>;
	hasOfferCatalog?: {
		"@type": "OfferCatalog";
		name: string;
		itemListElement: Array<{
			"@type": "Offer";
			position: number;
			url: string;
			itemOffered: {
				"@type": "Service";
				name: string;
				category: string;
				description: string;
				additionalProperty: Array<{
					"@type": "PropertyValue";
					name: string;
					value: string;
				}>;
			};
		}>;
	};
}

export interface BreadcrumbListJsonLd {
	"@context": "https://schema.org";
	"@type": "BreadcrumbList";
	"@id": string;
	itemListElement: Array<{
		"@type": "ListItem";
		position: number;
		name: string;
		item: string;
	}>;
}

export interface FaqPageJsonLd {
	"@context": "https://schema.org";
	"@type": "FAQPage";
	"@id": string;
	mainEntity: Array<{
		"@type": "Question";
		name: string;
		acceptedAnswer: {
			"@type": "Answer";
			text: string;
		};
	}>;
}

export type JsonLdDocument =
	| OrganizationJsonLd
	| WebSiteJsonLd
	| WebPageJsonLd
	| ServiceJsonLd
	| BreadcrumbListJsonLd
	| FaqPageJsonLd;

export function buildStructuredData(
	site: SiteConfig,
	fallbackOrigin?: string,
): Array<JsonLdDocument> {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const imageUrl = resolveAbsoluteAssetUrl(site.seo.ogImagePath, baseUrl);
	const logoUrl = site.brand.logo
		? resolveAbsoluteAssetUrl(site.brand.logo.src, baseUrl)
		: undefined;
	const orgId = `${baseUrl}/#organization`;
	const websiteId = `${baseUrl}/#website`;
	const serviceId = `${baseUrl}/#rental-service`;
	const areaServed = buildAreaServedList(site);

	const organization: OrganizationJsonLd = {
		"@context": "https://schema.org",
		"@type": "Organization",
		"@id": orgId,
		name: site.brand.name,
		url: `${baseUrl}/`,
		email: site.brand.contactEmail,
		description: site.seo.description,
		slogan: site.brand.tagline,
		image: imageUrl,
		...(logoUrl ? { logo: logoUrl } : null),
		knowsAbout: [
			"Jobsite equipment rental matching",
			...site.equipmentSection.items.map((item) => item.name),
		],
		areaServed,
		contactPoint: {
			"@type": "ContactPoint",
			contactType: "sales",
			email: site.brand.contactEmail,
			availableLanguage: ["English"],
			...(site.serviceArea?.states.length ? { areaServed: site.serviceArea.states } : null),
		},
	};

	const service: ServiceJsonLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		"@id": serviceId,
		name: `${site.brand.name} — ${site.brand.tagline}`,
		serviceType: "Jobsite equipment rental matching",
		description: site.seo.description,
		url: `${baseUrl}/`,
		image: imageUrl,
		provider: {
			"@id": orgId,
			"@type": "Organization",
			name: site.brand.name,
			url: `${baseUrl}/`,
		},
		areaServed,
		availableChannel: {
			"@type": "ServiceChannel",
			serviceUrl: `${baseUrl}/#top-signup`,
		},
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: `${site.brand.name} Jobsite Equipment Requests`,
			itemListElement: site.equipmentSection.items.map((item, index) => ({
				"@type": "Offer",
				position: index + 1,
				url: item.pageSlug ? `${baseUrl}/${item.pageSlug}` : `${baseUrl}/#equip-${item.id}`,
				itemOffered: {
					"@type": "Service",
					name: item.name,
					category: item.category,
					description: item.summary,
					additionalProperty: item.specs.map((spec) => ({
						"@type": "PropertyValue",
						name: spec.label,
						value: spec.value,
					})),
				},
			})),
		},
	};

	const faqPage: FaqPageJsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"@id": `${baseUrl}/#faq`,
		mainEntity: site.faqSection.items.map((faq) => ({
			"@type": "Question",
			name: faq.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: faq.answer,
			},
		})),
	};

	const website: WebSiteJsonLd = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": websiteId,
		url: `${baseUrl}/`,
		name: site.brand.name,
		description: site.seo.description,
		inLanguage: "en-US",
		publisher: {
			"@id": orgId,
		},
	};

	const webPage: WebPageJsonLd = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"@id": `${baseUrl}/#webpage`,
		url: `${baseUrl}/`,
		name: site.seo.title,
		description: site.seo.description,
		inLanguage: "en-US",
		isPartOf: {
			"@id": websiteId,
		},
		about: {
			"@id": serviceId,
		},
		...(site.lastModified ? { dateModified: site.lastModified } : null),
		speakable: {
			"@type": "SpeakableSpecification",
			cssSelector: [".hero-copy h1", ".hero-sub", ".faq-item"],
		},
	};

	return [organization, service, faqPage, website, webPage];
}

export function buildServicePageStructuredData(
	site: SiteConfig,
	page: ServicePageConfig,
	fallbackOrigin?: string,
): Array<JsonLdDocument> {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const pageUrl = `${baseUrl}/${page.slug}`;
	const imageUrl = resolveAbsoluteAssetUrl(site.seo.ogImagePath, baseUrl);
	const orgId = `${baseUrl}/#organization`;
	const websiteId = `${baseUrl}/#website`;
	const serviceId = `${pageUrl}#service`;
	const areaServed = buildAreaServedList(site);

	const breadcrumb: BreadcrumbListJsonLd = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		"@id": `${pageUrl}#breadcrumb`,
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: site.brand.name,
				item: `${baseUrl}/`,
			},
			{
				"@type": "ListItem",
				position: 2,
				name: page.navLabel,
				item: pageUrl,
			},
		],
	};

	const service: ServiceJsonLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		"@id": serviceId,
		name: page.hero.headline,
		serviceType:
			page.kind === "service-area"
				? `${site.serviceArea?.regionName ?? site.brand.regionLabel} Jobsite Equipment Rental Matching`
				: page.navLabel,
		description: page.seo.description,
		url: pageUrl,
		image: imageUrl,
		provider: {
			"@id": orgId,
			"@type": "Organization",
			name: site.brand.name,
			url: `${baseUrl}/`,
		},
		areaServed,
		availableChannel: {
			"@type": "ServiceChannel",
			serviceUrl: `${pageUrl}#top-signup`,
		},
		additionalProperty: page.specsSection.rows.map((row) => ({
			"@type": "PropertyValue",
			name: row.label,
			value: row.value,
		})),
	};

	const faqPage: FaqPageJsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"@id": `${pageUrl}#faq`,
		mainEntity: page.faqs.map((faq) => ({
			"@type": "Question",
			name: faq.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: faq.answer,
			},
		})),
	};

	const webPage: WebPageJsonLd = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"@id": `${pageUrl}#webpage`,
		url: pageUrl,
		name: page.seo.title,
		description: page.seo.description,
		inLanguage: "en-US",
		isPartOf: {
			"@id": websiteId,
		},
		about: {
			"@id": serviceId,
		},
		...(site.lastModified ? { dateModified: site.lastModified } : null),
		speakable: {
			"@type": "SpeakableSpecification",
			cssSelector: [".hero-copy h1", ".hero-sub", ".faq-item"],
		},
	};

	return [breadcrumb, service, faqPage, webPage];
}

export function serializeJsonLdForScript(doc: JsonLdDocument): string {
	return JSON.stringify(doc)
		.replaceAll("<", String.raw`\u003c`)
		.replaceAll(">", String.raw`\u003e`)
		.replaceAll("&", String.raw`\u0026`)
		.replaceAll("\u2028", String.raw`\u2028`)
		.replaceAll("\u2029", String.raw`\u2029`);
}
