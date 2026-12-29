import { env } from "cloudflare:workers";
import { getSiteConfig } from "../sites/registry.ts";
import { buildLlmsTxt, buildRobotsTxt, buildSitemapXml } from "./seo/machine-readable.ts";
import { resolvePrimaryDomain } from "./seo/structured-data.ts";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ALLOWED_EVENT_TYPES = new Set(["page_view", "cta_click", "signup_completed"]);
const MAX_BODY_BYTES = 8 * 1024;

type ApiResponse =
	| { ok: true; siteSlug: string }
	| { ok: true; leadId: string }
	| { ok: true; eventId: string }
	| { ok: false; error: string };

interface RawPayload {
	email?: unknown;
	website?: unknown;
	company_url?: unknown;
	equipment_interest?: unknown;
	intent_note?: unknown;
	event_type?: unknown;
	utm_source?: unknown;
	utm_medium?: unknown;
	utm_campaign?: unknown;
	utm_term?: unknown;
	utm_content?: unknown;
	referrer?: unknown;
}

function isPlainObject(value: unknown): value is RawPayload {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function jsonResponse(data: ApiResponse, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: {
			"content-type": "application/json; charset=utf-8",
			"cache-control": "no-store",
		},
	});
}

function textResponse(
	body: string,
	contentType: string,
	cacheControl = "public, max-age=3600",
): Response {
	return new Response(body, {
		status: 200,
		headers: {
			"content-type": contentType,
			"cache-control": cacheControl,
		},
	});
}

function cleanString(value: unknown, maxLen: number): string | null {
	if (typeof value !== "string") {
		return null;
	}
	const trimmed = value.trim();
	if (!trimmed) {
		return null;
	}
	return trimmed.slice(0, maxLen);
}

function cleanEquipmentInterest(value: unknown): string | null {
	if (Array.isArray(value)) {
		const items = value
			.filter((entry): entry is string => typeof entry === "string")
			.map((entry) => entry.trim())
			.filter(Boolean)
			.slice(0, 10);
		if (items.length === 0) {
			return null;
		}
		return items.join(", ").slice(0, 500);
	}
	return cleanString(value, 500);
}

async function readJsonObject(
	request: Request,
): Promise<{ ok: true; data: RawPayload } | { ok: false; response: Response }> {
	const contentLength = request.headers.get("content-length");
	if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
		return {
			ok: false,
			response: jsonResponse({ ok: false, error: "Payload too large." }, 413),
		};
	}

	let text: string;
	try {
		text = await request.text();
	} catch {
		return {
			ok: false,
			response: jsonResponse({ ok: false, error: "Unable to read request." }, 400),
		};
	}

	if (text.length > MAX_BODY_BYTES) {
		return {
			ok: false,
			response: jsonResponse({ ok: false, error: "Payload too large." }, 413),
		};
	}

	try {
		const parsed: unknown = JSON.parse(text);
		if (!isPlainObject(parsed)) {
			return {
				ok: false,
				response: jsonResponse({ ok: false, error: "Invalid JSON object." }, 400),
			};
		}
		return { ok: true, data: parsed };
	} catch {
		return {
			ok: false,
			response: jsonResponse({ ok: false, error: "Malformed JSON body." }, 400),
		};
	}
}

function extractCfGeo(request: Request): {
	country: string | null;
	region: string | null;
	city: string | null;
} {
	const cf = (
		request as Request & {
			cf?: { country?: unknown; region?: unknown; city?: unknown };
		}
	).cf;
	return {
		country: cleanString(cf?.country, 16),
		region: cleanString(cf?.region, 120),
		city: cleanString(cf?.city, 120),
	};
}

async function handleSignupCreate(request: Request): Promise<Response> {
	const parsed = await readJsonObject(request);
	if (!parsed.ok) {
		return parsed.response;
	}

	const body = parsed.data;
	const honeypot = cleanString(body.website, 200) ?? cleanString(body.company_url, 200);
	if (honeypot) {
		return jsonResponse({ ok: true, leadId: "ignored" }, 200);
	}

	const rawEmail = cleanString(body.email, 254);
	const email = rawEmail?.toLowerCase() ?? null;
	if (!email || !EMAIL_PATTERN.test(email)) {
		return jsonResponse({ ok: false, error: "Please enter a valid email address." }, 400);
	}

	const leadId = crypto.randomUUID();
	const siteSlug = env.SITE_SLUG;
	const geo = extractCfGeo(request);

	const equipmentInterest = cleanEquipmentInterest(body.equipment_interest);
	const utmSource = cleanString(body.utm_source, 120);
	const utmMedium = cleanString(body.utm_medium, 120);
	const utmCampaign = cleanString(body.utm_campaign, 160);
	const utmTerm = cleanString(body.utm_term, 160);
	const utmContent = cleanString(body.utm_content, 160);
	const referrer =
		cleanString(body.referrer, 500) ?? cleanString(request.headers.get("referer"), 500);

	await env.DB.prepare(
		`INSERT INTO leads (
			id, site_slug, email, equipment_interest,
			utm_source, utm_medium, utm_campaign, utm_term, utm_content,
			referrer, country, region, city
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
	)
		.bind(
			leadId,
			siteSlug,
			email,
			equipmentInterest,
			utmSource,
			utmMedium,
			utmCampaign,
			utmTerm,
			utmContent,
			referrer,
			geo.country,
			geo.region,
			geo.city,
		)
		.run();

	return jsonResponse({ ok: true, leadId }, 201);
}

async function handleSignupUpdate(request: Request, leadId: string): Promise<Response> {
	if (!UUID_PATTERN.test(leadId)) {
		return jsonResponse({ ok: false, error: "Invalid lead ID." }, 400);
	}

	const parsed = await readJsonObject(request);
	if (!parsed.ok) {
		return parsed.response;
	}

	const equipmentInterest = cleanEquipmentInterest(parsed.data.equipment_interest);
	const intentNote = cleanString(parsed.data.intent_note, 600);

	if (equipmentInterest === null && intentNote === null) {
		return jsonResponse(
			{
				ok: false,
				error: "Provide equipment_interest or intent_note to update.",
			},
			400,
		);
	}

	const result = await env.DB.prepare(
		`UPDATE leads
		 SET equipment_interest = COALESCE(?, equipment_interest),
		     intent_note = COALESCE(?, intent_note),
		     updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
		 WHERE id = ? AND site_slug = ?`,
	)
		.bind(equipmentInterest, intentNote, leadId, env.SITE_SLUG)
		.run();

	if (!result.meta.changes) {
		return jsonResponse({ ok: false, error: "Lead not found." }, 404);
	}

	return jsonResponse({ ok: true, leadId }, 200);
}

async function handleEventCreate(request: Request): Promise<Response> {
	const parsed = await readJsonObject(request);
	if (!parsed.ok) {
		return parsed.response;
	}

	const eventType = cleanString(parsed.data.event_type, 64);
	if (!eventType || !ALLOWED_EVENT_TYPES.has(eventType)) {
		return jsonResponse(
			{
				ok: false,
				error: "Invalid event_type. Expected page_view, cta_click, or signup_completed.",
			},
			400,
		);
	}

	const eventId = crypto.randomUUID();
	const geo = extractCfGeo(request);
	const utmSource = cleanString(parsed.data.utm_source, 120);
	const utmCampaign = cleanString(parsed.data.utm_campaign, 160);
	const referrer =
		cleanString(parsed.data.referrer, 500) ?? cleanString(request.headers.get("referer"), 500);

	await env.DB.prepare(
		`INSERT INTO events (
			id, site_slug, event_type, utm_source, utm_campaign, referrer, country
		) VALUES (?, ?, ?, ?, ?, ?, ?)`,
	)
		.bind(eventId, env.SITE_SLUG, eventType, utmSource, utmCampaign, referrer, geo.country)
		.run();

	return jsonResponse({ ok: true, eventId }, 201);
}

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);
		const { pathname } = url;
		const site = getSiteConfig(env.SITE_SLUG);
		const primaryDomain = resolvePrimaryDomain(site);

		// Enforce canonical apex host: redirect https://www.<domain><path><query> -> https://<domain><path><query>
		if (primaryDomain && url.hostname.toLowerCase() === `www.${primaryDomain}`) {
			const target = `https://${primaryDomain}${url.pathname}${url.search}`;
			return new Response(null, {
				status: 301,
				headers: {
					location: target,
					"cache-control": "public, max-age=86400",
				},
			});
		}

		try {
			if (pathname === "/robots.txt" && (request.method === "GET" || request.method === "HEAD")) {
				return textResponse(buildRobotsTxt(site, url.origin), "text/plain; charset=utf-8");
			}

			if (pathname === "/sitemap.xml" && (request.method === "GET" || request.method === "HEAD")) {
				return textResponse(buildSitemapXml(site, url.origin), "application/xml; charset=utf-8");
			}

			if (pathname === "/llms.txt" && (request.method === "GET" || request.method === "HEAD")) {
				return textResponse(buildLlmsTxt(site, url.origin), "text/markdown; charset=utf-8");
			}

			if (pathname === "/api/health" && request.method === "GET") {
				return jsonResponse({ ok: true, siteSlug: env.SITE_SLUG }, 200);
			}

			if (pathname === "/api/signup" && request.method === "POST") {
				return await handleSignupCreate(request);
			}

			if (pathname.startsWith("/api/signup/") && request.method === "PATCH") {
				const leadId = decodeURIComponent(pathname.slice("/api/signup/".length));
				return await handleSignupUpdate(request, leadId);
			}

			if (pathname === "/api/event" && request.method === "POST") {
				return await handleEventCreate(request);
			}

			if (pathname.startsWith("/api/")) {
				return jsonResponse({ ok: false, error: "Not found." }, 404);
			}

			if (env.ASSETS) {
				return await env.ASSETS.fetch(request);
			}

			return new Response("Not found", { status: 404 });
		} catch (error) {
			console.error("Worker error", {
				pathname,
				method: request.method,
				message: error instanceof Error ? error.message : String(error),
			});
			return jsonResponse({ ok: false, error: "Internal server error." }, 500);
		}
	},
} satisfies ExportedHandler;
