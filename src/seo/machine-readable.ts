import { isHousingSite } from "../../sites/registry.ts";
import type { AnySiteConfig } from "../../sites/registry.ts";
import { buildHousingLlmsTxt, buildHousingSitemapXml } from "./housing.ts";
import { resolveAbsoluteAssetUrl, resolveCanonicalBaseUrl } from "./structured-data.ts";

const EXPLICIT_CRAWLERS = [
	"Googlebot",
	"Google-Extended",
	"Bingbot",
	"OAI-SearchBot",
	"ChatGPT-User",
	"GPTBot",
	"PerplexityBot",
	"Perplexity-User",
	"Claude-SearchBot",
	"ClaudeBot",
	"Applebot",
	"Amazonbot",
	"Meta-ExternalAgent",
	"DuckDuckBot",
] as const;

function escapeXml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");
}

export function buildRobotsTxt(site: AnySiteConfig, fallbackOrigin?: string): string {
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const lines: Array<string> = ["User-agent: *", "Allow: /", "Disallow: /api/", ""];

	for (const bot of EXPLICIT_CRAWLERS) {
		lines.push(`User-agent: ${bot}`, "Allow: /", "Disallow: /api/", "");
	}

	lines.push(`Sitemap: ${baseUrl}/sitemap.xml`, "");
	return lines.join("\n");
}

export function buildSitemapXml(site: AnySiteConfig, fallbackOrigin?: string): string {
	if (isHousingSite(site)) {
		return buildHousingSitemapXml(site, fallbackOrigin);
	}
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const lastmod = site.lastModified ?? "2026-12-28";
	const ogImageUrl = resolveAbsoluteAssetUrl(site.seo.ogImagePath, baseUrl);

	const urlEntries: Array<{ loc: string; priority: string; imageLoc?: string }> = [
		{ loc: `${baseUrl}/`, priority: "1.0", imageLoc: ogImageUrl },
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
		...(entry.imageLoc
			? [
					"    <image:image>",
					`      <image:loc>${escapeXml(entry.imageLoc)}</image:loc>`,
					`      <image:title>${escapeXml(site.brand.name)}</image:title>`,
					"    </image:image>",
				]
			: []),
		"  </url>",
	]);

	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
		...xmlBlocks,
		"</urlset>",
		"",
	].join("\n");
}

export function buildLlmsTxt(site: AnySiteConfig, fallbackOrigin?: string): string {
	if (isHousingSite(site)) {
		return buildHousingLlmsTxt(site, fallbackOrigin);
	}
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
		`- [Full LLM Knowledge Base](${baseUrl}/llms-full.txt): Complete specs, city details, use cases, and all page FAQs`,
		`- [Sitemap](${baseUrl}/sitemap.xml): XML sitemap`,
		`- [Robots](${baseUrl}/robots.txt): Search and AI crawler policy`,
		"",
	);

	return lines.join("\n");
}

export function buildLlmsFullTxt(site: AnySiteConfig, fallbackOrigin?: string): string {
	if (isHousingSite(site)) {
		return buildHousingLlmsTxt(site, fallbackOrigin);
	}
	const baseUrl = resolveCanonicalBaseUrl(site, fallbackOrigin);
	const lines: Array<string> = [
		buildLlmsTxt(site, fallbackOrigin).trimEnd(),
		"",
		"---",
		"",
		"## Regional City & Corridor Details",
		"",
	];

	if (site.serviceArea) {
		for (const city of site.serviceArea.coreCities) {
			lines.push(`### ${city.name}, ${city.state} — ${city.role}`, "", city.highlights, "");
		}
	}

	if (site.servicePages && site.servicePages.length > 0) {
		lines.push("## Detailed Service & Equipment Pages", "");

		for (const page of site.servicePages) {
			lines.push(
				`### ${page.navLabel} (${baseUrl}/${page.slug})`,
				"",
				`**${page.hero.headline}**`,
				"",
				page.hero.answerSummary,
				"",
				`#### ${page.specsSection.heading}`,
				"",
				...page.specsSection.rows.map(
					(row) => `- **${row.label}:** ${row.value}${row.note ? ` — ${row.note}` : ""}`,
				),
				"",
				`#### ${page.useCasesSection.heading}`,
				"",
				...page.useCasesSection.items.map(
					(item) => `- **${item.title}:** ${item.description} Typical order: ${item.typicalOrder}.`,
				),
				"",
				`#### ${page.localDispatchSection.heading}`,
				"",
				page.localDispatchSection.body,
				"",
				...page.localDispatchSection.bullets.map((b) => `- ${b}`),
				"",
				`#### ${page.navLabel} FAQs`,
				"",
				...page.faqs.flatMap((faq) => [`**Q: ${faq.question}**`, "", faq.answer, ""]),
			);
		}
	}

	return lines.join("\n");
}
