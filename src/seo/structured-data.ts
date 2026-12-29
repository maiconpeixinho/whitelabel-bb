import type { SiteConfig } from "../../sites/schema.ts";

export function resolveCanonicalBaseUrl(site: SiteConfig, fallbackOrigin?: string): string {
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

export function resolvePrimaryDomain(site: SiteConfig): string | null {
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

function resolveAbsoluteAssetUrl(assetPath: string, baseUrl: string): string {
	if (assetPath.startsWith("https://") || assetPath.startsWith("http://")) {
		return assetPath;
	}
	const path = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
	return `${baseUrl}${path}`;
}

export interface OrganizationJsonLd {
	"@context": "https://schema.org";
	"@type": Array<"LocalBusiness" | "Organization">;
	"@id": string;
	name: string;
	url: string;
	email: string;
	description: string;
	slogan: string;
	image: string;
	logo?: string;
	areaServed: {
		"@type": "AdministrativeArea";
		name: string;
	};
	contactPoint: {
		"@type": "ContactPoint";
		contactType: "sales";
		email: string;
		availableLanguage: Array<string>;
	};
}

export interface ServiceJsonLd {
	"@context": "https://schema.org";
	"@type": "Service";
	"@id": string;
	name: string;
	serviceType: string;
	description: string;
	provider: {
		"@id": string;
		"@type": "Organization";
		name: string;
		url: string;
	};
	hasOfferCatalog: {
		"@type": "OfferCatalog";
		name: string;
		itemListElement: Array<{
			"@type": "Offer";
			position: number;
			availability: string;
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

export type JsonLdDocument = OrganizationJsonLd | ServiceJsonLd | FaqPageJsonLd;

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

	const organization: OrganizationJsonLd = {
		"@context": "https://schema.org",
		"@type": ["LocalBusiness", "Organization"],
		"@id": orgId,
		name: site.brand.name,
		url: `${baseUrl}/`,
		email: site.brand.contactEmail,
		description: site.seo.description,
		slogan: site.brand.tagline,
		image: imageUrl,
		...(logoUrl ? { logo: logoUrl } : null),
		areaServed: {
			"@type": "AdministrativeArea",
			name: site.brand.regionLabel,
		},
		contactPoint: {
			"@type": "ContactPoint",
			contactType: "sales",
			email: site.brand.contactEmail,
			availableLanguage: ["English"],
		},
	};

	const service: ServiceJsonLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		"@id": `${baseUrl}/#rental-service`,
		name: `${site.brand.name} — ${site.brand.tagline}`,
		serviceType: "Commercial Jobsite Equipment Rental",
		description: site.seo.description,
		provider: {
			"@id": orgId,
			"@type": "Organization",
			name: site.brand.name,
			url: `${baseUrl}/`,
		},
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: `${site.brand.name} Core Rental Fleet`,
			itemListElement: site.equipmentSection.items.map((item, index) => ({
				"@type": "Offer",
				position: index + 1,
				availability: "https://schema.org/InStock",
				url: `${baseUrl}/#equip-${item.id}`,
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

	return [organization, service, faqPage];
}

export function serializeJsonLdForScript(doc: JsonLdDocument): string {
	return JSON.stringify(doc)
		.replaceAll("<", String.raw`\u003c`)
		.replaceAll(">", String.raw`\u003e`)
		.replaceAll("&", String.raw`\u0026`)
		.replaceAll("\u2028", String.raw`\u2028`)
		.replaceAll("\u2029", String.raw`\u2029`);
}
