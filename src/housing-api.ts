import { env } from "cloudflare:workers";
import { queueHousingLeadAlert, queueProviderLeadAlert } from "./housing-alert.ts";
import { validateHousingLeadInput, validateProviderLeadInput } from "./housing-leads.ts";
import { cleanString } from "./leads.ts";

const MAX_BODY_BYTES = 8 * 1024;

interface HousingRawPayload {
	name?: unknown;
	phone?: unknown;
	email?: unknown;
	move_in_date?: unknown;
	length_of_stay?: unknown;
	party_size?: unknown;
	budget_range?: unknown;
	preferred_area?: unknown;
	job_site?: unknown;
	employer?: unknown;
	needs?: unknown;
	note?: unknown;
	page?: unknown;
	consent?: unknown;
	website?: unknown;
	company_url?: unknown;
	company?: unknown;
	property_type?: unknown;
	towns_served?: unknown;
	utm_source?: unknown;
	utm_medium?: unknown;
	utm_campaign?: unknown;
	utm_term?: unknown;
	utm_content?: unknown;
	referrer?: unknown;
}

type ApiResponse = { ok: true; leadId: string } | { ok: false; error: string };

function isHousingPayload(value: unknown): value is HousingRawPayload {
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

async function readJsonObject(
	request: Request,
): Promise<{ ok: true; data: HousingRawPayload } | { ok: false; response: Response }> {
	const contentLength = request.headers.get("content-length");
	if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
		return { ok: false, response: jsonResponse({ ok: false, error: "Payload too large." }, 413) };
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
		return { ok: false, response: jsonResponse({ ok: false, error: "Payload too large." }, 413) };
	}
	try {
		const parsed: unknown = JSON.parse(text);
		if (!isHousingPayload(parsed)) {
			return {
				ok: false,
				response: jsonResponse({ ok: false, error: "Invalid JSON object." }, 400),
			};
		}
		return { ok: true, data: parsed };
	} catch {
		return { ok: false, response: jsonResponse({ ok: false, error: "Malformed JSON body." }, 400) };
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

function attribution(request: Request, body: HousingRawPayload) {
	return {
		utmSource: cleanString(body.utm_source, 120),
		utmMedium: cleanString(body.utm_medium, 120),
		utmCampaign: cleanString(body.utm_campaign, 160),
		utmTerm: cleanString(body.utm_term, 160),
		utmContent: cleanString(body.utm_content, 160),
		referrer: cleanString(body.referrer, 500) ?? cleanString(request.headers.get("referer"), 500),
		geo: extractCfGeo(request),
	};
}

export async function handleHousingSignup(
	request: Request,
	ctx: ExecutionContext,
): Promise<Response> {
	const parsed = await readJsonObject(request);
	if (!parsed.ok) {
		return parsed.response;
	}
	const body = parsed.data;
	const honeypot = cleanString(body.website, 200) ?? cleanString(body.company_url, 200);
	if (honeypot) {
		return jsonResponse({ ok: true, leadId: "ignored" }, 200);
	}

	const validated = validateHousingLeadInput(body);
	if (!validated.ok) {
		return jsonResponse({ ok: false, error: validated.error }, 400);
	}

	const lead = validated.data;
	const leadId = crypto.randomUUID();
	const consentAt = new Date().toISOString();
	const attr = attribution(request, body);

	await env.DB.prepare(
		`INSERT INTO leads (
			id, site_slug, type, name, phone, email, move_in_date, length_of_stay, party_size,
			budget_range, preferred_area, job_site, employer, needs, note, page,
			consent_given, consent_at, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
			referrer, country, region, city
		) VALUES (?, ?, 'housing', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
	)
		.bind(
			leadId,
			env.SITE_SLUG,
			lead.name,
			lead.phone,
			lead.email,
			lead.moveInDate,
			lead.lengthOfStay,
			lead.partySize,
			lead.budgetRange,
			lead.preferredArea,
			lead.jobSite,
			lead.employer,
			lead.needs,
			lead.note,
			lead.page,
			consentAt,
			attr.utmSource,
			attr.utmMedium,
			attr.utmCampaign,
			attr.utmTerm,
			attr.utmContent,
			attr.referrer,
			attr.geo.country,
			attr.geo.region,
			attr.geo.city,
		)
		.run();

	queueHousingLeadAlert(
		{
			id: leadId,
			...lead,
			consentAt,
			utmSource: attr.utmSource,
			utmCampaign: attr.utmCampaign,
		},
		ctx,
	);

	return jsonResponse({ ok: true, leadId }, 201);
}

export async function handleProviderSignup(
	request: Request,
	ctx: ExecutionContext,
): Promise<Response> {
	const parsed = await readJsonObject(request);
	if (!parsed.ok) {
		return parsed.response;
	}
	const body = parsed.data;
	const honeypot = cleanString(body.website, 200) ?? cleanString(body.company_url, 200);
	if (honeypot) {
		return jsonResponse({ ok: true, leadId: "ignored" }, 200);
	}

	const validated = validateProviderLeadInput(body);
	if (!validated.ok) {
		return jsonResponse({ ok: false, error: validated.error }, 400);
	}

	const lead = validated.data;
	const leadId = crypto.randomUUID();
	const consentAt = new Date().toISOString();
	const attr = attribution(request, body);

	await env.DB.prepare(
		`INSERT INTO provider_leads (
			id, site_slug, type, name, company, phone, email, property_type, towns_served, note, page,
			consent_given, consent_at, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
			referrer, country, region, city
		) VALUES (?, ?, 'provider', ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
	)
		.bind(
			leadId,
			env.SITE_SLUG,
			lead.name,
			lead.company,
			lead.phone,
			lead.email,
			lead.propertyType,
			lead.townsServed,
			lead.note,
			lead.page,
			consentAt,
			attr.utmSource,
			attr.utmMedium,
			attr.utmCampaign,
			attr.utmTerm,
			attr.utmContent,
			attr.referrer,
			attr.geo.country,
			attr.geo.region,
			attr.geo.city,
		)
		.run();

	queueProviderLeadAlert({ id: leadId, ...lead }, ctx);
	return jsonResponse({ ok: true, leadId }, 201);
}
