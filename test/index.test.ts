import { env, exports } from "cloudflare:workers";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { beforeAll, describe, expect, it } from "vite-plus/test";
import { LandingPage } from "../shared/ui/LandingPage.tsx";
import { getSiteConfig } from "../sites/registry.ts";
import { renderHeadMeta } from "../src/seo/head.ts";

const SCHEMA_STATEMENTS = [
	`CREATE TABLE IF NOT EXISTS leads (
		id TEXT PRIMARY KEY,
		site_slug TEXT NOT NULL,
		email TEXT NOT NULL,
		equipment_interest TEXT,
		intent_note TEXT,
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

describe("smoke-test Worker SEO, GEO & redirects", () => {
	it("301 redirects www.<domain> to canonical apex preserving path and query", async () => {
		const response = await exports.default.fetch(
			"https://www.qcjobsiterentals.com/quote?utm_source=google&utm_campaign=fence",
			{ redirect: "manual" },
		);
		expect(response.status).toBe(301);
		expect(response.headers.get("location")).toBe(
			"https://qcjobsiterentals.com/quote?utm_source=google&utm_campaign=fence",
		);
	});

	it("serves /robots.txt allowing search & AI crawlers and disallowing /api/", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/robots.txt");
		expect(response.status).toBe(200);
		expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
		const text = await response.text();
		expect(text).toContain("User-agent: *");
		for (const bot of [
			"Googlebot",
			"Bingbot",
			"OAI-SearchBot",
			"ChatGPT-User",
			"PerplexityBot",
			"Claude-SearchBot",
			"ClaudeBot",
			"Applebot",
		]) {
			expect(text).toContain(`User-agent: ${bot}`);
		}
		expect(text).toContain("Disallow: /api/");
		expect(text).toContain("Sitemap: https://qcjobsiterentals.com/sitemap.xml");
	});

	it("serves valid /sitemap.xml with canonical URL and lastmod", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/sitemap.xml");
		expect(response.status).toBe(200);
		expect(response.headers.get("content-type")).toBe("application/xml; charset=utf-8");
		const xml = await response.text();
		expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
		expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
		expect(xml).toContain("<loc>https://qcjobsiterentals.com/</loc>");
		expect(xml).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
	});

	it("serves structured /llms.txt with brand, specs, process, FAQs, and contact", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/llms.txt");
		expect(response.status).toBe(200);
		expect(response.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
		const text = await response.text();
		expect(text).toContain("# QC Jobsite Rentals");
		expect(text).toContain("https://qcjobsiterentals.com/");
		expect(text).toContain("hello@qcjobsiterentals.com");
		expect(text).toContain("Temporary Chain-Link Fencing");
		expect(text).toContain("HDPE Ground Protection Mats");
		expect(text).toContain("Towable LED & Hybrid Light Towers");
		expect(text).toContain("## How Rental Dispatch Works");
		expect(text).toContain("## Frequently Asked Questions");
	});

	it("pre-renders full React SSG HTML with official logo, icons, and valid JSON-LD structured data", () => {
		const site = getSiteConfig("qcjobsiterentals");
		const html = renderToString(createElement(LandingPage, { site }));

		expect(html).toContain(site.hero.headline.replaceAll("&", "&amp;"));
		expect(html).toContain('srcSet="/brands/qcjobsiterentals/logo.webp"');
		expect(html).toContain('src="/brands/qcjobsiterentals/logo.png"');
		expect(html).toContain('src="/brands/qcjobsiterentals/logo-light.png"');
		expect(html).toContain('alt="QC Jobsite Rentals"');
		expect(html).toContain("Temporary Chain-Link Fencing");
		expect(html).toContain("HDPE Ground Protection Mats");
		expect(html).toContain("Towable LED &amp; Hybrid Light Towers");
		expect(html).toContain("Send Scope &amp; Location");
		expect(html).toContain("General &amp; Commercial Contractors");
		expect(html).toContain("How fast can you deliver to an active jobsite?");

		const head = renderHeadMeta(site);
		expect(head).toContain(
			'<link rel="icon" type="image/png" sizes="64x64" href="/brands/qcjobsiterentals/favicon.png" />',
		);
		expect(head).toContain(
			'<link rel="apple-touch-icon" sizes="180x180" href="/brands/qcjobsiterentals/apple-touch-icon.png" />',
		);
		expect(head).toContain(
			'<meta property="og:image" content="https://qcjobsiterentals.com/og-image.png" />',
		);

		const matches = Array.from(
			head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
		);
		expect(matches.length).toBe(3);

		const docs: Array<unknown> = matches.map((match) => {
			const parsed: unknown = JSON.parse(match[1]);
			return parsed;
		});

		expect(docs[0]).toMatchObject({
			"@context": "https://schema.org",
			"@type": ["LocalBusiness", "Organization"],
			email: "hello@qcjobsiterentals.com",
			logo: "https://qcjobsiterentals.com/brands/qcjobsiterentals/logo.png",
		});

		expect(docs[1]).toMatchObject({
			"@context": "https://schema.org",
			"@type": "Service",
			hasOfferCatalog: {
				"@type": "OfferCatalog",
				itemListElement: expect.arrayContaining([
					expect.objectContaining({ position: 1 }),
					expect.objectContaining({ position: 2 }),
					expect.objectContaining({ position: 3 }),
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
	});
});

describe("smoke-test Worker API", () => {
	beforeAll(async () => {
		for (const statement of SCHEMA_STATEMENTS) {
			await env.DB.prepare(statement).run();
		}
	});

	it("returns health status with configured site slug", async () => {
		const response = await exports.default.fetch("https://qcjobsiterentals.com/api/health");
		expect(response.status).toBe(200);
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

	it("creates a lead and updates optional equipment chips + note via PATCH", async () => {
		const createRes = await exports.default.fetch("https://qcjobsiterentals.com/api/signup", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				email: "PM@ContractorCo.com",
				utm_source: "google",
				utm_medium: "cpc",
				utm_campaign: "temp-fence-q1",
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

		const patchRes = await exports.default.fetch(
			`https://qcjobsiterentals.com/api/signup/${created.leadId}`,
			{
				method: "PATCH",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					equipment_interest: ["Temporary Fencing", "Light Towers"],
					intent_note: "600 lf next month",
				}),
			},
		);

		expect(patchRes.status).toBe(200);

		const row = await env.DB.prepare(
			"SELECT site_slug, email, equipment_interest, intent_note, utm_source, utm_campaign FROM leads WHERE id = ?",
		)
			.bind(created.leadId)
			.first<{
				site_slug: string;
				email: string;
				equipment_interest: string;
				intent_note: string;
				utm_source: string;
				utm_campaign: string;
			}>();

		expect(row).toEqual({
			site_slug: "qcjobsiterentals",
			email: "pm@contractorco.com",
			equipment_interest: "Temporary Fencing, Light Towers",
			intent_note: "600 lf next month",
			utm_source: "google",
			utm_campaign: "temp-fence-q1",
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
