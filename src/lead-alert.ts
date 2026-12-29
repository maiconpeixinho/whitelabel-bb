import { env } from "cloudflare:workers";
import { formatPhoneDisplay } from "./leads.ts";
import type { LeadRecord } from "./leads.ts";

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

function field(label: string, value: string | null | undefined): string {
	return `${label}: ${value && value.trim() ? value : "—"}`;
}

export async function sendLeadAlert(lead: LeadRecord, kind: "new" | "update"): Promise<void> {
	const destination = typeof env.LEAD_ALERT_TO === "string" ? env.LEAD_ALERT_TO.trim() : "";
	const fromAddress =
		typeof env.LEAD_ALERT_FROM === "string" && env.LEAD_ALERT_FROM.trim()
			? env.LEAD_ALERT_FROM.trim()
			: "hello@qcjobsiterentals.com";

	if (!destination) {
		console.warn("Lead alert skipped: LEAD_ALERT_TO is not configured", { leadId: lead.id });
		return;
	}

	if (!env.EMAIL) {
		console.warn("Lead alert skipped: EMAIL send binding is not configured", { leadId: lead.id });
		return;
	}

	const subjectPrefix = kind === "update" ? "Updated lead" : "New lead";
	const contact = lead.name || lead.email || formatPhoneDisplay(lead.phone);
	const subject = `${subjectPrefix}: ${contact} · ${lead.siteSlug}`;

	const lines = [
		`${subjectPrefix} for ${lead.siteSlug}`,
		"",
		field("Lead ID", lead.id),
		field("Name", lead.name),
		field("Phone", lead.phone ? formatPhoneDisplay(lead.phone) : null),
		field("Email", lead.email),
		field("Jobsite ZIP / city", lead.jobsiteLocation),
		field("Equipment", lead.equipmentInterest),
		field("Job start", lead.jobTiming),
		field("Note", lead.intentNote),
		field(
			"Consent",
			lead.consentGiven ? `Yes${lead.consentAt ? ` at ${lead.consentAt}` : ""}` : "No",
		),
		field("UTM source", lead.utmSource),
		field("UTM medium", lead.utmMedium),
		field("UTM campaign", lead.utmCampaign),
		field("Referrer", lead.referrer),
		field(
			"Approx. location",
			[lead.city, lead.region, lead.country].filter(Boolean).join(", ") || null,
		),
	];

	const text = lines.join("\n");
	const htmlRows = lines
		.slice(2)
		.map((line) => {
			const [label, ...rest] = line.split(": ");
			return `<tr><th align="left" style="padding:4px 12px 4px 0;vertical-align:top;">${escapeHtml(label)}</th><td style="padding:4px 0;">${escapeHtml(rest.join(": "))}</td></tr>`;
		})
		.join("");

	try {
		await env.EMAIL.send({
			to: destination,
			from: { email: fromAddress, name: "QC Jobsite Rentals" },
			replyTo: lead.email ?? fromAddress,
			subject,
			text,
			html: `<p>${escapeHtml(subjectPrefix)} saved for <strong>${escapeHtml(lead.siteSlug)}</strong>.</p><table>${htmlRows}</table>`,
		});
	} catch (error) {
		console.error("Lead alert email failed", {
			leadId: lead.id,
			kind,
			message: error instanceof Error ? error.message : String(error),
			code: error instanceof Error && "code" in error ? error.code : undefined,
		});
	}
}

export function queueLeadAlert(
	lead: LeadRecord,
	kind: "new" | "update",
	ctx?: ExecutionContext,
): void {
	const task = sendLeadAlert(lead, kind);
	if (ctx) {
		ctx.waitUntil(task);
		return;
	}
	void task;
}
