import {
	cleanString,
	isValidEmail,
	isValidName,
	normalizeEmail,
	normalizePhone,
	parseConsent,
} from "./leads.ts";

export interface HousingLeadInput {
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
	consentGiven: boolean;
}

export interface ProviderLeadInput {
	name: string | null;
	company: string | null;
	phone: string | null;
	email: string | null;
	propertyType: string | null;
	townsServed: string | null;
	note: string | null;
	page: string | null;
	consentGiven: boolean;
}

function cleanNeeds(value: unknown): string | null {
	if (Array.isArray(value)) {
		const items = value
			.filter((entry): entry is string => typeof entry === "string")
			.map((entry) => entry.trim())
			.filter(Boolean)
			.slice(0, 10);
		return items.length ? items.join(", ").slice(0, 300) : null;
	}
	return cleanString(value, 300);
}

function requireContact(input: {
	name?: unknown;
	phone?: unknown;
	email?: unknown;
}):
	| { ok: true; name: string; phone: string | null; email: string | null }
	| { ok: false; error: string } {
	const name = cleanString(input.name, 120);
	if (!name || !isValidName(name)) {
		return { ok: false, error: "Please enter a valid name." };
	}

	const email = normalizeEmail(input.email);
	if (email && !isValidEmail(email)) {
		return { ok: false, error: "Please enter a valid email address." };
	}

	const phoneRaw = cleanString(input.phone, 32);
	const phone = phoneRaw ? normalizePhone(phoneRaw) : null;
	if (phoneRaw && !phone) {
		return { ok: false, error: "Please enter a valid 10-digit phone number." };
	}

	if (!email && !phone) {
		return { ok: false, error: "Please enter a phone number or email address." };
	}

	return { ok: true, name, phone, email };
}

export function validateHousingLeadInput(input: {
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
}): { ok: true; data: HousingLeadInput } | { ok: false; error: string } {
	const contact = requireContact(input);
	if (!contact.ok) {
		return contact;
	}

	if (!parseConsent(input.consent)) {
		return { ok: false, error: "Please confirm consent to be contacted." };
	}

	return {
		ok: true,
		data: {
			name: contact.name,
			phone: contact.phone,
			email: contact.email,
			moveInDate: cleanString(input.move_in_date, 40),
			lengthOfStay: cleanString(input.length_of_stay, 80),
			partySize: cleanString(input.party_size, 40),
			budgetRange: cleanString(input.budget_range, 80),
			preferredArea: cleanString(input.preferred_area, 80),
			jobSite: cleanString(input.job_site, 80),
			employer: cleanString(input.employer, 120),
			needs: cleanNeeds(input.needs),
			note: cleanString(input.note, 600),
			page: cleanString(input.page, 200),
			consentGiven: true,
		},
	};
}

export function validateProviderLeadInput(input: {
	name?: unknown;
	company?: unknown;
	phone?: unknown;
	email?: unknown;
	property_type?: unknown;
	towns_served?: unknown;
	note?: unknown;
	page?: unknown;
	consent?: unknown;
}): { ok: true; data: ProviderLeadInput } | { ok: false; error: string } {
	const contact = requireContact(input);
	if (!contact.ok) {
		return contact;
	}

	if (!parseConsent(input.consent)) {
		return { ok: false, error: "Please confirm consent to be contacted." };
	}

	return {
		ok: true,
		data: {
			name: contact.name,
			company: cleanString(input.company, 160),
			phone: contact.phone,
			email: contact.email,
			propertyType: cleanString(input.property_type, 80),
			townsServed: cleanString(input.towns_served, 200),
			note: cleanString(input.note, 600),
			page: cleanString(input.page, 200),
			consentGiven: true,
		},
	};
}
