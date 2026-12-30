import { env, exports } from "cloudflare:workers";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { beforeAll, describe, expect, it } from "vite-plus/test";
import { SiteApp } from "../shared/ui/SiteApp.tsx";
import { getEquipmentSiteConfig as getSiteConfig } from "../sites/registry.ts";
import { renderHeadMeta } from "../src/seo/head.ts";

const SCHEMA_STATEMENTS = [
	`CREATE TABLE IF NOT EXISTS leads (
		id TEXT PRIMARY KEY,
		site_slug TEXT NOT NULL,
		email TEXT,
		name TEXT,
		phone TEXT,
		jobsite_location TEXT,
		job_timing TEXT,
		equipment_interest TEXT,
		intent_note TEXT,
		consent_given INTEGER NOT NULL DEFAULT 0,
		consent_at TEXT,
		utm_source TEXT,
		utm_medium TEXT,
		utm_campaign TEXT,
		utm_term TEXT,
		utm_content TEXT,
		referrer TEXT,
		country TEXT,
		region TEXT,
		city TEXT,
		created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
		updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
	)`,
	`CREATE TABLE IF NOT EXISTS events (
		id TEXT PRIMARY KEY,
		site_slug TEXT NOT NULL,
		event_type TEXT NOT NULL,
		utm_source TEXT,
		utm_campaign TEXT,
		referrer TEXT,
		country TEXT,
		created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
	)`,
];

const EXPECTED_SERVICE_SLUGS = [
	"temporary-fencing-rental",
	"ground-protection-mats-rental",
	"light-tower-rental",
	"quad-cities-service-area",
	"cedar-rapids-jobsite-rentals",
	"palo-jobsite-rentals",
	"marion-hiawatha-jobsite-rentals",
	"iowa-city-north-liberty-jobsite-rentals",
] as const;

describe("smoke-test Worker SEO, GEO & redirects", () => {
	it("301 redirects www.<domain> to canonical apex preserving path and query", async () => {
		const response = await exports.default.fetch(
			"https://www.qcjobsiterentals.com/temporary-fencing-rental?utm_source=google&utm_campaign=fence",
			{ redirect: "manual" },
		);
		expect(response.status).toBe(301);
		expect(response.headers.get("location")).toBe(
			"https://qcjobsiterentals.com/temporary-fencing-rental?utm_source=google&utm_campaign=fence",
		);
	});

	it("301 redirects plain http requests to canonical https apex", async () => {
		const response = await exports.default.fetch(
			"http://www.qcjobsiterentals.com/light-tower-rental/?utm_source=bing",
			{ redirect: "manual" },
		);
		expect(response.status).toBe(301);
		expect(response.headers.get("location")).toBe(
			"https://qcjobsiterentals.com/light-tower-rental?utm_source=bing",
		);
	});

	it("301 redirects trailing slashes and /index.html to the canonical path", async () => {
		const slash = await exports.default.fetch(
			"https://qcjobsiterentals.com/temporary-fencing-rental/",
			{ redirect: "manual" },
		);
		expect(slash.status).toBe(301);
		expect(slash.headers.get("location")).toBe("/temporary-fencing-rental");

		const indexHtml = await exports.default.fetch("https://qcjobsiterentals.com/index.html", {
			redirect: "manual",
		});
		expect(indexHtml.status).toBe(301);
		expect(indexHtml.headers.get("location")).toBe("/");
	});

	it("returns a helpful 404 page with status 404 and noindex header", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/missing-page");
		expect(response.status).toBe(404);
		expect(response.headers.get("x-robots-tag")).toBe("noindex, follow");
		const html = await response.text();
		expect(html).toContain("This page is not available.");
		expect(html).toContain('href="/temporary-fencing-rental"');
		expect(html).toContain('href="/ground-protection-mats-rental"');
		expect(html).toContain('href="/light-tower-rental"');
	});

	it("serves /robots.txt allowing search & AI crawlers and disallowing /api/", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/robots.txt");
		expect(response.status).toBe(200);
		expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
		const text = await response.text();
		expect(text).toContain("User-agent: *");
		for (const bot of [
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
		]) {
			expect(text).toContain(`User-agent: ${bot}`);
		}
		expect(text).toContain("Disallow: /api/");
		expect(text).toContain("Sitemap: https://qcjobsiterentals.com/sitemap.xml");
	});

	it("serves valid /sitemap.xml listing homepage, image tags, and all dedicated service pages", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/sitemap.xml");
		expect(response.status).toBe(200);
		expect(response.headers.get("content-type")).toBe("application/xml; charset=utf-8");
		const xml = await response.text();
		expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
		expect(xml).toContain(
			'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
		);
		expect(xml).toContain("<loc>https://qcjobsiterentals.com/</loc>");
		expect(xml).toContain("<image:loc>https://qcjobsiterentals.com/og-image.png</image:loc>");
		for (const slug of EXPECTED_SERVICE_SLUGS) {
			expect(xml).toContain(`<loc>https://qcjobsiterentals.com/${slug}</loc>`);
		}
		expect(xml).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
	});

	it("serves structured /llms.txt with Quad Cities service area, dedicated pages, specs, and FAQs", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/llms.txt");
		expect(response.status).toBe(200);
		expect(response.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
		const text = await response.text();
		expect(text).toContain("# QC Jobsite Rentals");
		expect(text).toContain("https://qcjobsiterentals.com/");
		expect(text).toContain("https://qcjobsiterentals.com/llms-full.txt");
		expect(text).toContain("hello@qcjobsiterentals.com");
		expect(text).toContain("Quad Cities + Cedar Rapids Corridor");
		for (const city of [
			"Davenport, IA",
			"Bettendorf, IA",
			"Moline, IL",
			"Rock Island, IL",
			"East Moline, IL",
			"Cedar Rapids, IA",
			"Palo, IA",
			"Marion, IA",
			"Hiawatha, IA",
			"North Liberty, IA",
			"Iowa City, IA",
		]) {
			expect(text).toContain(city);
		}
		for (const slug of EXPECTED_SERVICE_SLUGS) {
			expect(text).toContain(`https://qcjobsiterentals.com/${slug}`);
		}
		expect(text).toContain("Temporary Chain-Link Fencing");
		expect(text).toContain("HDPE Ground Protection Mats");
		expect(text).toContain("Towable LED & Hybrid Light Towers");
		expect(text).toContain("Jobsite Generators");
		expect(text).toContain("Scissor & Boom Lifts");
		expect(text).toContain("Telehandlers");
		expect(text).toContain("Storage Containers");
		expect(text).toContain("Portable Toilets");
		expect(text).toContain("Dumpsters");
		expect(text).toContain("## How Matching Works");
		expect(text).toContain("## Frequently Asked Questions");
	});

	it("serves /llms-full.txt with detailed city highlights, full spec tables, and all page FAQs", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/llms-full.txt");
		expect(response.status).toBe(200);
		expect(response.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
		const text = await response.text();
		expect(text).toContain("## Regional City & Corridor Details");
		expect(text).toContain("## Detailed Service & Equipment Pages");
		expect(text).toContain("Eastern Iowa Industrial Center");
		expect(text).toContain("How is temporary fencing priced in the Quad Cities?");
		expect(text).toContain(
			"How many 4'×8' ground protection mats do I need for a temporary roadway?",
		);
	});

	it("pre-renders homepage SSG HTML with logo, Quad Cities coverage, links, and JSON-LD", () => {
		const site = getSiteConfig("qcjobsiterentals");
		const html = renderToString(createElement(SiteApp, { site, pathname: "/" }));

		expect(html).toContain(site.hero.headline.replaceAll("&", "&amp;"));
		expect(html).toContain('srcSet="/brands/qcjobsiterentals/logo.webp"');
		expect(html).toContain('src="/brands/qcjobsiterentals/logo.png"');
		expect(html).toContain('src="/brands/qcjobsiterentals/logo-light.png"');
		expect(html).toContain('alt="QC Jobsite Rentals"');
		expect(html).toContain("Davenport");
		expect(html).toContain("Bettendorf");
		expect(html).toContain("Moline");
		expect(html).toContain("Rock Island");
		expect(html).toContain("East Moline");
		expect(html).toContain("Cedar Rapids");
		expect(html).toContain("Palo");
		expect(html).toContain("Marion");
		expect(html).toContain("Hiawatha");
		expect(html).toContain("North Liberty");
		expect(html).toContain("Iowa City");
		expect(html).toContain("Generators");
		expect(html).toContain("Dumpsters");
		expect(site.leadForm.equipmentOptions).toEqual(
			expect.arrayContaining([
				"Generators",
				"Scissor / Boom Lifts",
				"Telehandlers",
				"Storage Containers",
				"Portable Toilets",
				"Dumpsters",
			]),
		);
		for (const slug of EXPECTED_SERVICE_SLUGS) {
			expect(html).toContain(`href="/${slug}"`);
		}

		const head = renderHeadMeta(site);
		expect(head).toContain(
			'<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />',
		);
		expect(head).toContain('<meta name="geo.region" content="US-IA;US-IL" />');
		expect(head).toContain(
			'<link rel="alternate" type="text/markdown" title="LLMs Context" href="/llms.txt" />',
		);
		expect(head).toContain(
			'<link rel="alternate" type="text/markdown" title="LLMs Full Context" href="/llms-full.txt" />',
		);
		expect(head).toContain(
			'<link rel="icon" type="image/png" sizes="64x64" href="/brands/qcjobsiterentals/favicon.png" />',
		);
		expect(head).toContain(
			'<link rel="apple-touch-icon" sizes="180x180" href="/brands/qcjobsiterentals/apple-touch-icon.png" />',
		);
		expect(head).toContain(
			'<meta property="og:image" content="https://qcjobsiterentals.com/og-image.png" />',
		);
		expect(site.seo.title.length).toBeLessThanOrEqual(60);
		expect(site.seo.description.length).toBeLessThanOrEqual(155);
		expect(html).not.toContain("In Stock");
		expect(html).not.toContain("Specs &amp; rates");

		const matches = Array.from(
			head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
		);
		expect(matches.length).toBe(5);

		const docs: Array<unknown> = matches.map((match) => {
			const parsed: unknown = JSON.parse(match[1]);
			return parsed;
		});

		expect(docs[0]).toMatchObject({
			"@context": "https://schema.org",
			"@type": "Organization",
			email: "hello@qcjobsiterentals.com",
			logo: "https://qcjobsiterentals.com/brands/qcjobsiterentals/logo.png",
			knowsAbout: expect.arrayContaining([
				"Jobsite equipment rental matching",
				"Temporary Chain-Link Fencing",
			]),
			areaServed: expect.arrayContaining([
				{ "@type": "AdministrativeArea", name: "Quad Cities & Cedar Rapids Corridor" },
				{ "@type": "State", name: "Iowa" },
				{ "@type": "State", name: "Illinois" },
				{ "@type": "City", name: "Davenport, IA" },
				{ "@type": "City", name: "Bettendorf, IA" },
				{ "@type": "City", name: "Moline, IL" },
				{ "@type": "City", name: "Rock Island, IL" },
				{ "@type": "City", name: "East Moline, IL" },
				{ "@type": "City", name: "Cedar Rapids, IA" },
				{ "@type": "City", name: "Palo, IA" },
				{ "@type": "City", name: "Marion, IA" },
				{ "@type": "City", name: "Hiawatha, IA" },
				{ "@type": "City", name: "North Liberty, IA" },
				{ "@type": "City", name: "Iowa City, IA" },
			]),
		});

		expect(docs[1]).toMatchObject({
			"@context": "https://schema.org",
			"@type": "Service",
			hasOfferCatalog: {
				"@type": "OfferCatalog",
				itemListElement: expect.arrayContaining([
					expect.objectContaining({
						position: 1,
						url: "https://qcjobsiterentals.com/temporary-fencing-rental",
					}),
					expect.objectContaining({
						position: 2,
						url: "https://qcjobsiterentals.com/ground-protection-mats-rental",
					}),
					expect.objectContaining({
						position: 3,
						url: "https://qcjobsiterentals.com/light-tower-rental",
					}),
				]),
			},
		});

		expect(docs[2]).toMatchObject({
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: expect.arrayContaining([
				expect.objectContaining({
					"@type": "Question",
					name: site.faqSection.items[0].question,
				}),
			]),
		});

		expect(docs[3]).toMatchObject({
			"@context": "https://schema.org",
			"@type": "WebSite",
			url: "https://qcjobsiterentals.com/",
			name: "QC Jobsite Rentals",
		});

		expect(docs[4]).toMatchObject({
			"@context": "https://schema.org",
			"@type": "WebPage",
			url: "https://qcjobsiterentals.com/",
			speakable: {
				"@type": "SpeakableSpecification",
			},
		});
	});

	it("pre-renders dedicated equipment and service-area pages with unique canonicals and JSON-LD", () => {
		const site = getSiteConfig("qcjobsiterentals");
		const pages = site.servicePages ?? [];
		expect(pages.map((p) => p.slug)).toEqual([...EXPECTED_SERVICE_SLUGS]);

		for (const page of pages) {
			const html = renderToString(createElement(SiteApp, { site, pathname: `/${page.slug}` }));
			expect(html).toContain(page.hero.headline.replaceAll("&", "&amp;"));
			expect(html).toContain('aria-label="Breadcrumb"');
			expect(html).toContain('data-signup-widget="hero"');

			const head = renderHeadMeta(site, page);
			expect(page.seo.title.length).toBeLessThanOrEqual(60);
			expect(page.seo.description.length).toBeLessThanOrEqual(155);
			expect(head).toContain(
				`<link rel="canonical" href="https://qcjobsiterentals.com/${page.slug}" />`,
			);
			expect(head).toContain(
				`<meta property="og:url" content="https://qcjobsiterentals.com/${page.slug}" />`,
			);

			const matches = Array.from(
				head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
			);
			expect(matches.length).toBe(4);

			const docs: Array<unknown> = matches.map((match) => {
				const parsed: unknown = JSON.parse(match[1]);
				return parsed;
			});

			expect(docs[0]).toMatchObject({
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [
					{ position: 1, item: "https://qcjobsiterentals.com/" },
					{ position: 2, name: page.navLabel, item: `https://qcjobsiterentals.com/${page.slug}` },
				],
			});

			expect(docs[1]).toMatchObject({
				"@context": "https://schema.org",
				"@type": "Service",
				url: `https://qcjobsiterentals.com/${page.slug}`,
				areaServed: expect.arrayContaining([
					{ "@type": "City", name: "Davenport, IA" },
					{ "@type": "City", name: "Bettendorf, IA" },
					{ "@type": "City", name: "Moline, IL" },
					{ "@type": "City", name: "Rock Island, IL" },
					{ "@type": "City", name: "East Moline, IL" },
					{ "@type": "City", name: "Cedar Rapids, IA" },
					{ "@type": "City", name: "Iowa City, IA" },
				]),
			});

			expect(docs[2]).toMatchObject({
				"@context": "https://schema.org",
				"@type": "FAQPage",
				mainEntity: expect.arrayContaining([
					expect.objectContaining({
						"@type": "Question",
						name: page.faqs[0].question,
					}),
				]),
			});

			expect(docs[3]).toMatchObject({
				"@context": "https://schema.org",
				"@type": "WebPage",
				url: `https://qcjobsiterentals.com/${page.slug}`,
				speakable: {
					"@type": "SpeakableSpecification",
				},
			});
		}
	});
});

describe("smoke-test Worker API", () => {
	beforeAll(async () => {
		for (const statement of SCHEMA_STATEMENTS) {
			await env.DB.prepare(statement).run();
		}
	});

	it("returns health status with configured site slug and noindex header", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/api/health");
		expect(response.status).toBe(200);
		expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
		expect(await response.json()).toEqual({
			ok: true,
			siteSlug: "qcjobsiterentals",
		});
	});

	it("rejects invalid email addresses on POST /api/signup", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/api/signup", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ email: "not-an-email" }),
		});
		expect(response.status).toBe(400);
		const body = await response.json<{ ok: boolean; error: string }>();
		expect(body.ok).toBe(false);
	});

	it("requires a phone number or email address on POST /api/signup", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/api/signup", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ name: "Pat Lee", jobsite_location: "52801" }),
		});
		expect(response.status).toBe(400);
		const body = await response.json<{ ok: boolean; error: string }>();
		expect(body.ok).toBe(false);
		expect(body.error).toMatch(/phone number or email/i);
	});

	it("silently ignores honeypot bot submissions without writing to D1", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/api/signup", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				email: "bot@spam.example",
				website: "https://spam.example",
			}),
		});
		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ ok: true, leadId: "ignored" });

		const row = await env.DB.prepare("SELECT id FROM leads WHERE email = ?")
			.bind("bot@spam.example")
			.first();
		expect(row).toBeNull();
	});

	it("creates a lead with contact fields, consent, and updates via PATCH", async () => {
		const createRes = await exports.default.fetch("https://qcjobsiterentals.com/api/signup", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				name: "Pat Lee",
				phone: "(563) 555-0142",
				email: "PM@ContractorCo.com",
				jobsite_location: "52801",
				job_timing: "Within 2 weeks",
				equipment_interest: ["Temporary Fencing"],
				intent_note: "Need privacy screen",
				consent: true,
				utm_source: "google",
				utm_medium: "cpc",
				utm_campaign: "temp-fence-qc",
				referrer: "https://www.google.com/",
			}),
		});

		expect(createRes.status).toBe(201);
		const created = await createRes.json<{
			ok: boolean;
			leadId: string;
		}>();
		expect(created.ok).toBe(true);
		expect(created.leadId).toMatch(/^[0-9a-f-]{36}$/i);

		const initialRow = await env.DB.prepare(
			"SELECT equipment_interest, phone, consent_given FROM leads WHERE id = ?",
		)
			.bind(created.leadId)
			.first<{ equipment_interest: string; phone: string; consent_given: number }>();
		expect(initialRow?.equipment_interest).toBe("Temporary Fencing");
		expect(initialRow?.phone).toBe("5635550142");
		expect(initialRow?.consent_given).toBe(1);

		const patchRes = await exports.default.fetch(
			`https://qcjobsiterentals.com/api/signup/${created.leadId}`,
			{
				method: "PATCH",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					equipment_interest: ["Temporary Fencing", "Light Towers"],
					intent_note: "600 lf next month in Davenport",
				}),
			},
		);

		expect(patchRes.status).toBe(200);

		const row = await env.DB.prepare(
			"SELECT site_slug, email, name, jobsite_location, job_timing, equipment_interest, intent_note, utm_source, utm_campaign FROM leads WHERE id = ?",
		)
			.bind(created.leadId)
			.first<{
				site_slug: string;
				email: string;
				name: string;
				jobsite_location: string;
				job_timing: string;
				equipment_interest: string;
				intent_note: string;
				utm_source: string;
				utm_campaign: string;
			}>();

		expect(row).toEqual({
			site_slug: "qcjobsiterentals",
			email: "pm@contractorco.com",
			name: "Pat Lee",
			jobsite_location: "52801",
			job_timing: "Within 2 weeks",
			equipment_interest: "Temporary Fencing, Light Towers",
			intent_note: "600 lf next month in Davenport",
			utm_source: "google",
			utm_campaign: "temp-fence-qc",
		});
	});

	it("accepts a phone-only lead and still saves when alert email is unconfigured", async () => {
		const createRes = await exports.default.fetch("https://qcjobsiterentals.com/api/signup", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				name: "Jordan Hale",
				phone: "3095550199",
				jobsite_location: "Moline",
				job_timing: "This month",
				equipment_interest: ["Light Towers"],
				consent: true,
			}),
		});
		expect(createRes.status).toBe(201);
		const created = await createRes.json<{ ok: boolean; leadId: string }>();
		const row = await env.DB.prepare(
			"SELECT email, phone, jobsite_location FROM leads WHERE id = ?",
		)
			.bind(created.leadId)
			.first<{ email: string | null; phone: string; jobsite_location: string }>();
		expect(row).toEqual({
			email: null,
			phone: "3095550199",
			jobsite_location: "Moline",
		});
	});

	it("records valid analytics events and rejects unknown event types", async () => {
		const okRes = await exports.default.fetch("https://qcjobsiterentals.com/api/event", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				event_type: "page_view",
				utm_source: "linkedin",
				utm_campaign: "civil-ops",
			}),
		});
		expect(okRes.status).toBe(201);

		const badRes = await exports.default.fetch("https://qcjobsiterentals.com/api/event", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ event_type: "unknown_event" }),
		});
		expect(badRes.status).toBe(400);
	});
});
