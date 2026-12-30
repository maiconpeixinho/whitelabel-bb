import { env } from "cloudflare:workers";
import { formatPhoneDisplay } from "./leads.ts";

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

async function sendAlert(
	subject: string,
	lines: Array<string>,
	replyTo: string | null,
): Promise<void> {
	const destination = typeof env.LEAD_ALERT_TO === "string" ? env.LEAD_ALERT_TO.trim() : "";
	const fromAddress =
		typeof env.LEAD_ALERT_FROM === "string" && env.LEAD_ALERT_FROM.trim()
			? env.LEAD_ALERT_FROM.trim()
			: "hello@cedarrapidscrewliving.com";

	if (!destination) {
		console.warn("Lead alert skipped: LEAD_ALERT_TO is not configured");
		return;
	}
	if (!env.EMAIL) {
		console.warn("Lead alert skipped: EMAIL send binding is not configured");
		return;
	}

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
			from: { email: fromAddress, name: "Cedar Rapids Crew Living" },
			replyTo: replyTo ?? fromAddress,
			subject,
			text,
			html: `<p>${escapeHtml(subject)}</p><table>${htmlRows}</table>`,
		});
	} catch (error) {
		console.error("Lead alert email failed", {
			message: error instanceof Error ? error.message : String(error),
		});
	}
}

export function queueHousingLeadAlert(
	lead: {
		id: string;
		name: string | null;
		phone: string | null;
		email: string | null;
		moveInDate: string | null;
		lengthOfStay: string | null;
		partySize: string | null;
		budgetRange: string | null;
		preferredArea: string | null;
		jobSite: string | null;
		employer: string | null;
		needs: string | null;
		note: string | null;
		page: string | null;
		consentAt: string | null;
		utmSource: string | null;
		utmCampaign: string | null;
	},
	ctx?: ExecutionContext,
): void {
	const contact = lead.name || lead.email || formatPhoneDisplay(lead.phone);
	const lines = [
		`New housing lead for cedarrapidscrewliving`,
		"",
		field("Lead ID", lead.id),
		field("Name", lead.name),
		field("Phone", lead.phone ? formatPhoneDisplay(lead.phone) : null),
		field("Email", lead.email),
		field("Move-in", lead.moveInDate),
		field("Length of stay", lead.lengthOfStay),
		field("People", lead.partySize),
		field("Budget", lead.budgetRange),
		field("Preferred area", lead.preferredArea),
		field("Job site", lead.jobSite),
		field("Employer", lead.employer),
		field("Needs", lead.needs),
		field("Note", lead.note),
		field("Page", lead.page),
		field("Consent", lead.consentAt ? `Yes at ${lead.consentAt}` : "Yes"),
		field("UTM source", lead.utmSource),
		field("UTM campaign", lead.utmCampaign),
	];
	const task = sendAlert(`New housing lead: ${contact}`, lines, lead.email);
	if (ctx) {
		ctx.waitUntil(task);
		return;
	}
	void task;
}

export function queueProviderLeadAlert(
	lead: {
		id: string;
		name: string | null;
		company: string | null;
		phone: string | null;
		email: string | null;
		propertyType: string | null;
		townsServed: string | null;
		note: string | null;
		page: string | null;
	},
	ctx?: ExecutionContext,
): void {
	const contact = lead.company || lead.name || lead.email || formatPhoneDisplay(lead.phone);
	const lines = [
		`New provider lead for cedarrapidscrewliving`,
		"",
		field("Lead ID", lead.id),
		field("Name", lead.name),
		field("Company", lead.company),
		field("Phone", lead.phone ? formatPhoneDisplay(lead.phone) : null),
		field("Email", lead.email),
		field("Property type", lead.propertyType),
		field("Towns served", lead.townsServed),
		field("Note", lead.note),
		field("Page", lead.page),
	];
	const task = sendAlert(`New provider lead: ${contact}`, lines, lead.email);
	if (ctx) {
		ctx.waitUntil(task);
		return;
	}
	void task;
}
