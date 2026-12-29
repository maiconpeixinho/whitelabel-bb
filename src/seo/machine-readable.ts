import type { SiteConfig } from "../../sites/schema.ts";
import { resolveCanonicalBaseUrl } from "./structured-data.ts";

const EXPLICIT_CRAWLERS = [
	"Googlebot",
	"Bingbot",
	"OAI-SearchBot",
	"ChatGPT-User",
	"PerplexityBot",
	"Claude-SearchBot",
	"ClaudeBot",
	"Applebot",
] as const;

function escapeXml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");
}

export function buildRobotsTxt(site: SiteConfig, fallbackOrigin?: string): string {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const lines: Array<string> = ["User-agent: *", "Allow: /", "Disallow: /api/", ""];

	for (const bot of EXPLICIT_CRAWLERS) {
		lines.push(`User-agent: ${bot}`, "Allow: /", "Disallow: /api/", "");
	}

	lines.push(`Sitemap: ${baseUrl}/sitemap.xml`, "");
	return lines.join("\n");
}

export function buildSitemapXml(site: SiteConfig, fallbackOrigin?: string): string {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const lastmod = site.lastModified ?? "2026-12-28";

	const urlEntries: Array<{ loc: string; priority: string }> = [
		{ loc: `${baseUrl}/`, priority: "1.0" },
		...(site.servicePages ?? []).map((page) => ({
			loc: `${baseUrl}/${page.slug}`,
			priority: "0.9",
		})),
	];

	const xmlBlocks = urlEntries.flatMap((entry) => [
		"  <url>",
		`    <loc>${escapeXml(entry.loc)}</loc>`,
		`    <lastmod>${escapeXml(lastmod)}</lastmod>`,
		"    <changefreq>weekly</changefreq>",
		`    <priority>${entry.priority}</priority>`,
		"  </url>",
	]);

	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...xmlBlocks,
		"</urlset>",
		"",
	].join("\n");
}

export function buildLlmsTxt(site: SiteConfig, fallbackOrigin?: string): string {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const lines: Array<string> = [
		`# ${site.brand.name}`,
		"",
		`> ${site.brand.tagline}. ${site.seo.description}`,
		"",
		`- Canonical URL: ${baseUrl}/`,
		`- Matching Service Email: ${site.brand.contactEmail}`,
		`- Service Area: ${site.serviceArea ? `${site.serviceArea.shortLabel} — ${site.serviceArea.coreCities.map((c) => `${c.name}, ${c.state}`).join(", ")}` : site.brand.regionLabel}`,
		`- Follow-up: ${site.brand.responseSla}`,
		`- Note: ${site.disclaimer}`,
		"",
	];

	if (site.serviceArea) {
		lines.push(
			`## Service Area: ${site.serviceArea.shortLabel}`,
			"",
			site.serviceArea.dispatchSummary,
			"",
			`- **Core Cities:** ${site.serviceArea.coreCities.map((c) => `${c.name}, ${c.state}`).join(" · ")}`,
			`- **Counties Covered:** ${site.serviceArea.counties.join(" · ")}`,
			`- **Key Industrial Corridors:** ${site.serviceArea.corridors.join(" · ")}`,
			"",
		);
	}

	if (site.servicePages && site.servicePages.length > 0) {
		lines.push(
			"## Dedicated Equipment & Local Coverage Pages",
			"",
			...site.servicePages.map(
				(page) => `- [${page.navLabel}](${baseUrl}/${page.slug}): ${page.llmsSummary}`,
			),
			"",
		);
	}

	lines.push("## Rental Equipment & Specifications", "");

	for (const item of site.equipmentSection.items) {
		lines.push(
			`### ${item.name} (${item.category})`,
			"",
			item.summary,
			...(item.pageSlug ? ["", `- **Dedicated Page:** ${baseUrl}/${item.pageSlug}`] : []),
			"",
			...item.specs.map((spec) => `- **${spec.label}:** ${spec.value}`),
			`- **Scale / Availability:** ${item.availabilityTag}`,
			`- **Common Deployments:** ${item.idealFor.join(", ")}`,
			"",
		);
	}

	lines.push(
		"## How Matching Works",
		"",
		...site.workflowSection.steps.map(
			(step) => `${step.number}. **${step.title}** — ${step.description} (${step.detail})`,
		),
		"",
		"## Target Industries",
		"",
		...site.industriesSection.items.map(
			(industry) =>
				`- **${industry.title}:** ${industry.description} Typical package: ${industry.typicalPackage}.`,
		),
		"",
		"## Frequently Asked Questions",
		"",
		...site.faqSection.items.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
		"## Machine-Readable Resources",
		"",
		`- [Homepage](${baseUrl}/): Equipment specs and local rental request form`,
		...(site.servicePages ?? []).map(
			(page) => `- [${page.navLabel}](${baseUrl}/${page.slug}): ${page.seo.title}`,
		),
		`- [Sitemap](${baseUrl}/sitemap.xml): XML sitemap`,
		`- [Robots](${baseUrl}/robots.txt): Search and AI crawler policy`,
		"",
	);

	return lines.join("\n");
}
