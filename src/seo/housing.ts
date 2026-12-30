import type { HousingSiteConfig } from "../../sites/housing-schema.ts";
import { resolveCanonicalBaseUrl } from "./structured-data.ts";

function escapeXml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");
}

export function housingPagePaths(site: HousingSiteConfig): Array<string> {
	return [
		"/",
		...site.towns.map((town) => `/${town.slug}`),
		`/${site.guidePage.slug}`,
		`/${site.providerPage.slug}`,
		"/privacy",
	];
}

export function resolveHousingPage(
	site: HousingSiteConfig,
	pathname: string,
):
	| { kind: "home" }
	| {
			kind: "town";
			slug: string;
			title: string;
			description: string;
			faqs: HousingSiteConfig["faqSection"]["items"];
	  }
	| {
			kind: "guide" | "provider" | "privacy";
			slug: string;
			title: string;
			description: string;
			faqs: HousingSiteConfig["faqSection"]["items"];
	  }
	| undefined {
	const normalized = pathname.replace(/\/+$/, "") || "/";
	if (normalized === "/") {
		return { kind: "home" };
	}
	const slug = normalized.replace(/^\/+/, "");
	const town = site.towns.find((item) => item.slug === slug);
	if (town) {
		return {
			kind: "town",
			slug: town.slug,
			title: town.seo.title,
			description: town.seo.description,
			faqs: town.faqs,
		};
	}
	if (slug === site.guidePage.slug) {
		return {
			kind: "guide",
			slug,
			title: site.guidePage.seo.title,
			description: site.guidePage.seo.description,
			faqs: site.guidePage.faqs,
		};
	}
	if (slug === site.providerPage.slug) {
		return {
			kind: "provider",
			slug,
			title: site.providerPage.seo.title,
			description: site.providerPage.seo.description,
			faqs: site.providerPage.faqs,
		};
	}
	if (slug === "privacy") {
		return {
			kind: "privacy",
			slug,
			title: site.privacyPage.seo.title,
			description: site.privacyPage.seo.description,
			faqs: [],
		};
	}
	return undefined;
}

export function buildHousingSitemapXml(site: HousingSiteConfig, fallbackOrigin?: string): string {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const lastmod = site.lastModified ?? "2026-12-30";
	const urls = housingPagePaths(site).map((path) => {
		const loc = path === "/" ? `${baseUrl}/` : `${baseUrl}${path}`;
		return [
			"  <url>",
			`    <loc>${escapeXml(loc)}</loc>`,
			`    <lastmod>${escapeXml(lastmod)}</lastmod>`,
			"    <changefreq>weekly</changefreq>",
			`    <priority>${path === "/" ? "1.0" : "0.8"}</priority>`,
			"  </url>",
		].join("\n");
	});
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls,
		"</urlset>",
		"",
	].join("\n");
}

export function buildHousingLlmsTxt(site: HousingSiteConfig, fallbackOrigin?: string): string {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	return [
		`# ${site.brand.name}`,
		"",
		`> ${site.brand.tagline}. ${site.seo.description}`,
		"",
		`- Canonical URL: ${baseUrl}/`,
		`- Email: ${site.brand.contactEmail}`,
		`- Note: ${site.disclaimer}`,
		"",
		"## Town pages",
		"",
		...site.towns.map((town) => `- [${town.name}](${baseUrl}/${town.slug}): ${town.llmsSummary}`),
		"",
		`## [${site.guidePage.navLabel}](${baseUrl}/${site.guidePage.slug})`,
		"",
		site.guidePage.llmsSummary,
		"",
		`## [${site.providerPage.navLabel}](${baseUrl}/${site.providerPage.slug})`,
		"",
		site.providerPage.llmsSummary,
		"",
		"## Sources",
		"",
		...site.sources.map((source) => `- [${source.label}](${source.href})`),
		"",
	].join("\n");
}

export type HousingJsonLd =
	| {
			"@context": "https://schema.org";
			"@type": "Organization";
			"@id": string;
			name: string;
			url: string;
			email: string;
			description: string;
	  }
	| {
			"@context": "https://schema.org";
			"@type": "WebSite";
			"@id": string;
			url: string;
			name: string;
			publisher: { "@id": string };
	  }
	| {
			"@context": "https://schema.org";
			"@type": "WebPage";
			url: string;
			name: string;
			description: string;
	  }
	| {
			"@context": "https://schema.org";
			"@type": "BreadcrumbList";
			itemListElement: Array<{
				"@type": "ListItem";
				position: number;
				name: string;
				item: string;
			}>;
	  }
	| {
			"@context": "https://schema.org";
			"@type": "FAQPage";
			mainEntity: Array<{
				"@type": "Question";
				name: string;
				acceptedAnswer: { "@type": "Answer"; text: string };
			}>;
	  };

export function serializeHousingJsonLd(doc: HousingJsonLd): string {
	return JSON.stringify(doc)
		.replaceAll("<", String.raw`\u003c`)
		.replaceAll(">", String.raw`\u003e`)
		.replaceAll("&", String.raw`\u0026`)
		.replaceAll("\u2028", String.raw`\u2028`)
		.replaceAll("\u2029", String.raw`\u2029`);
}

export function buildHousingStructuredData(
	site: HousingSiteConfig,
	pathname: string,
	fallbackOrigin?: string,
): Array<HousingJsonLd> {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const page = resolveHousingPage(site, pathname);
	const pageUrl = !page || page.kind === "home" ? `${baseUrl}/` : `${baseUrl}/${page.slug}`;
	const title = !page || page.kind === "home" ? site.seo.title : page.title;
	const description = !page || page.kind === "home" ? site.seo.description : page.description;
	const faqs = !page || page.kind === "home" ? site.faqSection.items : page.faqs;
	const orgId = `${baseUrl}/#organization`;

	const docs: Array<HousingJsonLd> = [
		{
			"@context": "https://schema.org",
			"@type": "Organization",
			"@id": orgId,
			name: site.brand.name,
			url: `${baseUrl}/`,
			email: site.brand.contactEmail,
			description: site.seo.description,
		},
		{
			"@context": "https://schema.org",
			"@type": "WebSite",
			"@id": `${baseUrl}/#website`,
			url: `${baseUrl}/`,
			name: site.brand.name,
			publisher: { "@id": orgId },
		},
		{
			"@context": "https://schema.org",
			"@type": "WebPage",
			url: pageUrl,
			name: title,
			description,
		},
	];

	if (page && page.kind !== "home") {
		docs.push({
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: site.brand.name, item: `${baseUrl}/` },
				{ "@type": "ListItem", position: 2, name: title, item: pageUrl },
			],
		});
	}

	if (faqs.length > 0) {
		docs.push({
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: faqs.map((faq) => ({
				"@type": "Question",
				name: faq.question,
				acceptedAnswer: { "@type": "Answer", text: faq.answer },
			})),
		});
	}

	return docs;
}
