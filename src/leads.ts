const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{0,118}[\p{L}\p{M}.]$/u;
const LOCATION_PATTERN = /^(?:\d{5}(?:-\d{4})?|[\p{L}\p{M}][\p{L}\p{M} .,'-]{1,78})$/u;
const TIMING_PATTERN = /^[\p{L}\p{N}][\p{L}\p{N} .,'+/-]{0,78}$/u;

export interface LeadInput {
	name: string | null;
	phone: string | null;
	email: string | null;
	jobsiteLocation: string | null;
	jobTiming: string | null;
	equipmentInterest: string | null;
	intentNote: string | null;
	consentGiven: boolean;
}

export interface LeadRecord extends LeadInput {
	id: string;
	siteSlug: string;
	utmSource: string | null;
	utmMedium: string | null;
	utmCampaign: string | null;
	utmTerm: string | null;
	utmContent: string | null;
	referrer: string | null;
	country: string | null;
	region: string | null;
	city: string | null;
	consentAt: string | null;
}

export function cleanString(value: unknown, maxLen: number): string | null {
	if (typeof value !== "string") {
		return null;
	}
	const trimmed = value.trim();
	if (!trimmed) {
		return null;
	}
	return trimmed.slice(0, maxLen);
}

export function cleanEquipmentInterest(value: unknown): string | null {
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

export function normalizeEmail(value: unknown): string | null {
	const raw = cleanString(value, 254);
	return raw ? raw.toLowerCase() : null;
}

export function isValidEmail(email: string): boolean {
	return EMAIL_PATTERN.test(email);
}

export function normalizePhone(value: unknown): string | null {
	const raw = cleanString(value, 32);
	if (!raw) {
		return null;
	}
	const digits = raw.replaceAll(/\D/g, "");
	if (digits.length === 10) {
		return digits;
	}
	if (digits.length === 11 && digits.startsWith("1")) {
		return digits.slice(1);
	}
	return null;
}

export function isValidName(name: string): boolean {
	return name.length >= 2 && NAME_PATTERN.test(name);
}

export function isValidLocation(location: string): boolean {
	return LOCATION_PATTERN.test(location);
}

export function isValidTiming(timing: string): boolean {
	return TIMING_PATTERN.test(timing);
}

export function parseConsent(value: unknown): boolean {
	return value === true || value === "true" || value === 1 || value === "1";
}

export function validateLeadInput(input: {
	name?: unknown;
	phone?: unknown;
	email?: unknown;
	jobsite_location?: unknown;
	job_timing?: unknown;
	equipment_interest?: unknown;
	intent_note?: unknown;
	consent?: unknown;
}): { ok: true; data: LeadInput } | { ok: false; error: string } {
	const name = cleanString(input.name, 120);
	if (name && !isValidName(name)) {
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

	const jobsiteLocation = cleanString(input.jobsite_location, 80);
	if (jobsiteLocation && !isValidLocation(jobsiteLocation)) {
		return { ok: false, error: "Please enter a ZIP code or city." };
	}

	const jobTiming = cleanString(input.job_timing, 80);
	if (jobTiming && !isValidTiming(jobTiming)) {
		return { ok: false, error: "Please enter a valid job start timing." };
	}

	return {
		ok: true,
		data: {
			name,
			phone,
			email,
			jobsiteLocation,
			jobTiming,
			equipmentInterest: cleanEquipmentInterest(input.equipment_interest),
			intentNote: cleanString(input.intent_note, 600),
			consentGiven: parseConsent(input.consent),
		},
	};
}

export function formatPhoneDisplay(phone: string | null): string {
	if (!phone) {
		return "—";
	}
	if (phone.length === 10) {
		return `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`;
	}
	return phone;
}
