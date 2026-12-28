import { env, exports } from "cloudflare:workers";
import { beforeAll, describe, expect, it } from "vite-plus/test";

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

describe("smoke-test Worker API", () => {
	beforeAll(async () => {
		for (const statement of SCHEMA_STATEMENTS) {
			await env.DB.prepare(statement).run();
		}
	});

	it("returns health status with configured site slug", async () => {
		const response = await exports.default.fetch("https://example.com/api/health");
		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({
			ok: true,
			siteSlug: "qcjobsiterentals",
		});
	});

	it("rejects invalid email addresses on POST /api/signup", async () => {
		const response = await exports.default.fetch("https://example.com/api/signup", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ email: "not-an-email" }),
		});
		expect(response.status).toBe(400);
		const body = await response.json<{ ok: boolean; error: string }>();
		expect(body.ok).toBe(false);
	});

	it("silently ignores honeypot bot submissions without writing to D1", async () => {
		const response = await exports.default.fetch("https://example.com/api/signup", {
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
		const createRes = await exports.default.fetch("https://example.com/api/signup", {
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
			`https://example.com/api/signup/${created.leadId}`,
			{
				method: "PATCH",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					equipment_interest: ["Temporary Fencing", "Light Towers"],
					intent_note: "Dallas TX, 600 lf next month",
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
			intent_note: "Dallas TX, 600 lf next month",
			utm_source: "google",
			utm_campaign: "temp-fence-q1",
		});
	});

	it("records valid analytics events and rejects unknown event types", async () => {
		const okRes = await exports.default.fetch("https://example.com/api/event", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				event_type: "page_view",
				utm_source: "linkedin",
				utm_campaign: "civil-ops",
			}),
		});
		expect(okRes.status).toBe(201);

		const badRes = await exports.default.fetch("https://example.com/api/event", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ event_type: "unknown_event" }),
		});
		expect(badRes.status).toBe(400);
	});
});
