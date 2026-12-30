import { env } from "cloudflare:workers";
import { getSiteConfig, isHousingSite } from "../sites/registry.ts";
import { handleHousingSignup, handleProviderSignup } from "./housing-api.ts";
import { queueLeadAlert } from "./lead-alert.ts";
import { cleanEquipmentInterest, cleanString, validateLeadInput } from "./leads.ts";
import type { LeadRecord } from "./leads.ts";
import { renderNotFoundHtml } from "./not-found-html.ts";
import {
	buildLlmsFullTxt,
	buildLlmsTxt,
	buildRobotsTxt,
	buildSitemapXml,
} from "./seo/machine-readable.ts";
import { resolvePrimaryDomain } from "./seo/structured-data.ts";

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
	name?: unknown;
	phone?: unknown;
	jobsite_location?: unknown;
	job_timing?: unknown;
	consent?: unknown;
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
			"x-robots-tag": "noindex, nofollow",
			"x-content-type-options": "nosniff",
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
			"x-content-type-options": "nosniff",
		},
	});
}

function redirectResponse(location: string): Response {
	return new Response(null, {
		status: 301,
		headers: {
			location,
			"cache-control": "public, max-age=86400",
		},
	});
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

function canonicalPathname(pathname: string): string | null {
	if (pathname === "/index.html") {
		return "/";
	}
	if (pathname.endsWith("/index.html")) {
		const withoutIndex = pathname.slice(0, -"/index.html".length);
		return withoutIndex || "/";
	}
	if (pathname.length > 1 && pathname.endsWith("/")) {
		return pathname.replace(/\/+$/, "") || "/";
	}
	return null;
}

function isHtmlNavigation(request: Request, pathname: string): boolean {
	if (request.method !== "GET" && request.method !== "HEAD") {
		return false;
	}
	if (pathname.startsWith("/api/")) {
		return false;
	}
	const lastSegment = pathname.split("/").pop() ?? "";
	if (lastSegment.includes(".") && !lastSegment.endsWith(".html")) {
		return false;
	}
	return true;
}

async function serveNotFoundPage(
	request: Request,
	url: URL,
	site: ReturnType<typeof getSiteConfig>,
): Promise<Response> {
	if (env.ASSETS) {
		const assetResponse = await env.ASSETS.fetch(
			new Request(new URL("/404.html", url.origin), {
				method: request.method,
				headers: request.headers,
			}),
		);
		if (assetResponse.ok) {
			const headers = new Headers(assetResponse.headers);
			headers.set("cache-control", "no-store");
			headers.set("x-robots-tag", "noindex, follow");
			return new Response(request.method === "HEAD" ? null : assetResponse.body, {
				status: 404,
				headers,
			});
		}
	}

	return new Response(request.method === "HEAD" ? null : renderNotFoundHtml(site), {
		status: 404,
		headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-store",
			"x-robots-tag": "noindex, follow",
		},
	});
}

async function loadLead(leadId: string): Promise<LeadRecord | null> {
	const row = await env.DB.prepare(
		`SELECT id, site_slug, name, phone, email, jobsite_location, job_timing,
		        equipment_interest, intent_note, consent_given, consent_at,
		        utm_source, utm_medium, utm_campaign, utm_term, utm_content,
		        referrer, country, region, city
		 FROM leads WHERE id = ? AND site_slug = ?`,
	)
		.bind(leadId, env.SITE_SLUG)
		.first<{
			id: string;
			site_slug: string;
			name: string | null;
			phone: string | null;
			email: string | null;
			jobsite_location: string | null;
			job_timing: string | null;
			equipment_interest: string | null;
			intent_note: string | null;
			consent_given: number | null;
			consent_at: string | null;
			utm_source: string | null;
			utm_medium: string | null;
			utm_campaign: string | null;
			utm_term: string | null;
			utm_content: string | null;
			referrer: string | null;
			country: string | null;
			region: string | null;
			city: string | null;
		}>();

	if (!row) {
		return null;
	}

	return {
		id: row.id,
		siteSlug: row.site_slug,
		name: row.name,
		phone: row.phone,
		email: row.email,
		jobsiteLocation: row.jobsite_location,
		jobTiming: row.job_timing,
		equipmentInterest: row.equipment_interest,
		intentNote: row.intent_note,
		consentGiven: Boolean(row.consent_given),
		consentAt: row.consent_at,
		utmSource: row.utm_source,
		utmMedium: row.utm_medium,
		utmCampaign: row.utm_campaign,
		utmTerm: row.utm_term,
		utmContent: row.utm_content,
		referrer: row.referrer,
		country: row.country,
		region: row.region,
		city: row.city,
	};
}

async function handleSignupCreate(request: Request, ctx: ExecutionContext): Promise<Response> {
	const parsed = await readJsonObject(request);
	if (!parsed.ok) {
		return parsed.response;
	}

	const body = parsed.data;
	const honeypot = cleanString(body.website, 200) ?? cleanString(body.company_url, 200);
	if (honeypot) {
		return jsonResponse({ ok: true, leadId: "ignored" }, 200);
	}

	const validated = validateLeadInput(body);
	if (!validated.ok) {
		return jsonResponse({ ok: false, error: validated.error }, 400);
	}

	const lead = validated.data;
	const leadId = crypto.randomUUID();
	const siteSlug = env.SITE_SLUG;
	const geo = extractCfGeo(request);
	const consentAt = lead.consentGiven ? new Date().toISOString() : null;

	const utmSource = cleanString(body.utm_source, 120);
	const utmMedium = cleanString(body.utm_medium, 120);
	const utmCampaign = cleanString(body.utm_campaign, 160);
	const utmTerm = cleanString(body.utm_term, 160);
	const utmContent = cleanString(body.utm_content, 160);
	const referrer =
		cleanString(body.referrer, 500) ?? cleanString(request.headers.get("referer"), 500);

	await env.DB.prepare(
		`INSERT INTO leads (
			id, site_slug, email, name, phone, jobsite_location, job_timing,
			equipment_interest, intent_note, consent_given, consent_at,
			utm_source, utm_medium, utm_campaign, utm_term, utm_content,
			referrer, country, region, city
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
	)
		.bind(
			leadId,
			siteSlug,
			lead.email,
			lead.name,
			lead.phone,
			lead.jobsiteLocation,
			lead.jobTiming,
			lead.equipmentInterest,
			lead.intentNote,
			lead.consentGiven ? 1 : 0,
			consentAt,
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

	queueLeadAlert(
		{
			id: leadId,
			siteSlug,
			...lead,
			consentAt,
			utmSource,
			utmMedium,
			utmCampaign,
			utmTerm,
			utmContent,
			referrer,
			country: geo.country,
			region: geo.region,
			city: geo.city,
		},
		"new",
		ctx,
	);

	return jsonResponse({ ok: true, leadId }, 201);
}

async function handleSignupUpdate(
	request: Request,
	leadId: string,
	ctx: ExecutionContext,
): Promise<Response> {
	if (!UUID_PATTERN.test(leadId)) {
		return jsonResponse({ ok: false, error: "Invalid lead ID." }, 400);
	}

	const parsed = await readJsonObject(request);
	if (!parsed.ok) {
		return parsed.response;
	}

	const equipmentInterest = cleanEquipmentInterest(parsed.data.equipment_interest);
	const intentNote = cleanString(parsed.data.intent_note, 600);
	const jobsiteLocation = cleanString(parsed.data.jobsite_location, 80);
	const jobTiming = cleanString(parsed.data.job_timing, 80);

	if (
		equipmentInterest === null &&
		intentNote === null &&
		jobsiteLocation === null &&
		jobTiming === null
	) {
		return jsonResponse(
			{
				ok: false,
				error:
					"Provide equipment_interest, intent_note, jobsite_location, or job_timing to update.",
			},
			400,
		);
	}

	const result = await env.DB.prepare(
		`UPDATE leads
		 SET equipment_interest = COALESCE(?, equipment_interest),
		     intent_note = COALESCE(?, intent_note),
		     jobsite_location = COALESCE(?, jobsite_location),
		     job_timing = COALESCE(?, job_timing),
		     updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
		 WHERE id = ? AND site_slug = ?`,
	)
		.bind(equipmentInterest, intentNote, jobsiteLocation, jobTiming, leadId, env.SITE_SLUG)
		.run();

	if (!result.meta.changes) {
		return jsonResponse({ ok: false, error: "Lead not found." }, 404);
	}

	const updated = await loadLead(leadId);
	if (updated) {
		queueLeadAlert(updated, "update", ctx);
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
	async fetch(request: Request, _workerEnv: Env, ctx: ExecutionContext): Promise<Response> {
		const url = new URL(request.url);
		const { pathname } = url;
		const site = getSiteConfig(env.SITE_SLUG);
		const primaryDomain = resolvePrimaryDomain(site);
		const hostname = url.hostname.toLowerCase();

		const canonicalPath =
			request.method === "GET" || request.method === "HEAD" ? canonicalPathname(pathname) : null;

		if (primaryDomain) {
			const isApex = hostname === primaryDomain;
			const isWww = hostname === `www.${primaryDomain}`;
			if ((isApex || isWww) && (url.protocol === "http:" || isWww)) {
				return redirectResponse(
					`https://${primaryDomain}${canonicalPath ?? url.pathname}${url.search}`,
				);
			}
		}

		if (canonicalPath) {
			return redirectResponse(`${canonicalPath}${url.search}`);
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

			if (
				pathname === "/llms-full.txt" &&
				(request.method === "GET" || request.method === "HEAD")
			) {
				return textResponse(buildLlmsFullTxt(site, url.origin), "text/markdown; charset=utf-8");
			}

			if (pathname === "/api/health" && request.method === "GET") {
				return jsonResponse({ ok: true, siteSlug: env.SITE_SLUG }, 200);
			}

			if (pathname === "/api/signup" && request.method === "POST") {
				if (isHousingSite(site)) {
					return await handleHousingSignup(request, ctx);
				}
				return await handleSignupCreate(request, ctx);
			}

			if (pathname === "/api/provider" && request.method === "POST") {
				if (isHousingSite(site)) {
					return await handleProviderSignup(request, ctx);
				}
				return jsonResponse({ ok: false, error: "Not found." }, 404);
			}

			if (pathname.startsWith("/api/signup/") && request.method === "PATCH") {
				const leadId = decodeURIComponent(pathname.slice("/api/signup/".length));
				return await handleSignupUpdate(request, leadId, ctx);
			}

			if (pathname === "/api/event" && request.method === "POST") {
				return await handleEventCreate(request);
			}

			if (pathname.startsWith("/api/")) {
				return jsonResponse({ ok: false, error: "Not found." }, 404);
			}

			if (env.ASSETS) {
				const assetResponse = await env.ASSETS.fetch(request);
				if (assetResponse.status !== 404) {
					return assetResponse;
				}
				if (isHtmlNavigation(request, pathname)) {
					return await serveNotFoundPage(request, url, site);
				}
				return assetResponse;
			}

			if (isHtmlNavigation(request, pathname)) {
				return await serveNotFoundPage(request, url, site);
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
} satisfies ExportedHandler<Env>;
