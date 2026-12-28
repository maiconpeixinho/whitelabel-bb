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

	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		"  <url>",
		`    <loc>${escapeXml(`${baseUrl}/`)}</loc>`,
		`    <lastmod>${escapeXml(lastmod)}</lastmod>`,
		"    <changefreq>weekly</changefreq>",
		"    <priority>1.0</priority>",
		"  </url>",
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
		`- Dispatch & Quotes Email: ${site.brand.contactEmail}`,
		`- Service Focus: ${site.brand.regionLabel}`,
		`- Turnaround: ${site.brand.responseSla}`,
		"",
		"## Rental Equipment & Specifications",
		"",
	];

	for (const item of site.equipmentSection.items) {
		lines.push(
			`### ${item.name} (${item.category})`,
			"",
			item.summary,
			"",
			...item.specs.map((spec) => `- **${spec.label}:** ${spec.value}`),
			`- **Scale / Availability:** ${item.availabilityTag}`,
			`- **Common Deployments:** ${item.idealFor.join(", ")}`,
			"",
		);
	}

	lines.push(
		"## How Rental Dispatch Works",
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
		`- [Homepage](${baseUrl}/): Full equipment catalog, specs, and rate request form`,
		`- [Sitemap](${baseUrl}/sitemap.xml): XML sitemap`,
		`- [Robots](${baseUrl}/robots.txt): Search and AI crawler policy`,
		"",
	);

	return lines.join("\n");
}
