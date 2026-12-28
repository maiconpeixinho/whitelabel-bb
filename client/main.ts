import "./styles.css";

interface RuntimeConfig {
	siteSlug: string;
	savedMessage: string;
	analytics: {
		posthogKey: string;
		posthogHost: string;
		clarityId: string;
	};
}

interface UtmAttribution {
	utm_source: string | null;
	utm_medium: string | null;
	utm_campaign: string | null;
	utm_term: string | null;
	utm_content: string | null;
	referrer: string | null;
}

const UTM_STORAGE_KEY = "smoke_test_utm_v1";

function loadRuntimeConfig(): RuntimeConfig {
	const el = document.getElementById("site-runtime-config");
	if (!el?.textContent) {
		return {
			siteSlug: "qcjobsiterentals",
			savedMessage: "Details saved.",
			analytics: { posthogKey: "", posthogHost: "", clarityId: "" },
		};
	}
	return JSON.parse(el.textContent) as RuntimeConfig;
}

function captureAttribution(): UtmAttribution {
	const params = new URLSearchParams(window.location.search);
	const fromUrl: UtmAttribution = {
		utm_source: params.get("utm_source"),
		utm_medium: params.get("utm_medium"),
		utm_campaign: params.get("utm_campaign"),
		utm_term: params.get("utm_term"),
		utm_content: params.get("utm_content"),
		referrer: document.referrer || null,
	};

	const hasUrlUtms = Boolean(
		fromUrl.utm_source ||
		fromUrl.utm_medium ||
		fromUrl.utm_campaign ||
		fromUrl.utm_term ||
		fromUrl.utm_content,
	);

	try {
		if (hasUrlUtms) {
			sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(fromUrl));
			return fromUrl;
		}
		const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
		if (stored) {
			const parsed = JSON.parse(stored) as UtmAttribution;
			return {
				...parsed,
				referrer: parsed.referrer ?? fromUrl.referrer,
			};
		}
	} catch {
		// sessionStorage may be disabled in strict privacy contexts
	}

	return fromUrl;
}

function trackFirstPartyEvent(
	eventType: "page_view" | "cta_click" | "signup_completed",
	attribution: UtmAttribution,
): void {
	const payload = JSON.stringify({
		event_type: eventType,
		utm_source: attribution.utm_source,
		utm_campaign: attribution.utm_campaign,
		referrer: attribution.referrer,
	});

	if (navigator.sendBeacon) {
		const blob = new Blob([payload], { type: "application/json" });
		const sent = navigator.sendBeacon("/api/event", blob);
		if (sent) {
			return;
		}
	}

	void fetch("/api/event", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: payload,
		keepalive: true,
	}).catch(() => undefined);
}

function loadOptionalThirdPartyAnalytics(config: RuntimeConfig): void {
	const { clarityId, posthogKey, posthogHost } = config.analytics;

	if (clarityId) {
		const script = document.createElement("script");
		script.async = true;
		script.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
		document.head.appendChild(script);
	}

	if (posthogKey) {
		const host = posthogHost || "https://us.i.posthog.com";
		const script = document.createElement("script");
		script.async = true;
		script.src = `${host.replace(/\/$/, "")}/static/array.js`;
		script.addEventListener("load", () => {
			const posthog = (
				window as unknown as {
					posthog?: { init: (key: string, opts: Record<string, string>) => void };
				}
			).posthog;
			posthog?.init(posthogKey, { api_host: host });
		});
		document.head.appendChild(script);
	}
}

function initSignupWidget(
	widget: HTMLElement,
	attribution: UtmAttribution,
	savedMessage: string,
): void {
	const signupForm = widget.querySelector<HTMLFormElement>("[data-signup-form]");
	const confirmedBox = widget.querySelector<HTMLElement>("[data-signup-confirmed]");
	const errorEl = widget.querySelector<HTMLElement>("[data-signup-error]");
	const submitBtn = widget.querySelector<HTMLButtonElement>("[data-submit-btn]");
	const followupForm = widget.querySelector<HTMLFormElement>("[data-followup-form]");
	const followupBtn = widget.querySelector<HTMLButtonElement>("[data-followup-btn]");
	const followupStatus = widget.querySelector<HTMLElement>("[data-followup-status]");
	const chips = Array.from(widget.querySelectorAll<HTMLButtonElement>("[data-chip]"));

	if (!signupForm || !confirmedBox || !errorEl || !submitBtn) {
		return;
	}

	let activeLeadId: string | null = null;
	const selectedChips = new Set<string>();

	const showError = (message: string): void => {
		errorEl.textContent = message;
		errorEl.hidden = false;
	};

	const clearError = (): void => {
		errorEl.textContent = "";
		errorEl.hidden = true;
	};

	const saveFollowUp = async (showSuccess: boolean): Promise<void> => {
		if (!activeLeadId || activeLeadId === "ignored") {
			return;
		}
		const noteInput = followupForm?.querySelector<HTMLInputElement>('input[name="intent_note"]');
		const intentNote = noteInput?.value.trim() ?? "";
		const equipmentInterest = Array.from(selectedChips);

		if (equipmentInterest.length === 0 && !intentNote) {
			return;
		}

		if (followupBtn) {
			followupBtn.disabled = true;
		}

		try {
			const response = await fetch(`/api/signup/${encodeURIComponent(activeLeadId)}`, {
				method: "PATCH",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					equipment_interest: equipmentInterest,
					intent_note: intentNote || undefined,
				}),
			});
			if (response.ok && followupStatus && showSuccess) {
				followupStatus.textContent = savedMessage;
				followupStatus.hidden = false;
			}
		} catch {
			if (followupStatus && showSuccess) {
				followupStatus.textContent =
					"Could not save optional note right now—your email is already saved.";
				followupStatus.hidden = false;
			}
		} finally {
			if (followupBtn) {
				followupBtn.disabled = false;
			}
		}
	};

	signupForm.addEventListener("submit", async (event) => {
		event.preventDefault();
		clearError();

		const emailInput = signupForm.querySelector<HTMLInputElement>('input[name="email"]');
		const honeypotInput = signupForm.querySelector<HTMLInputElement>('input[name="website"]');
		const email = emailInput?.value.trim() ?? "";

		if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
			showError("Please enter a valid work or personal email address.");
			emailInput?.focus();
			return;
		}

		const originalLabel = submitBtn.textContent ?? "Submit";
		submitBtn.disabled = true;
		submitBtn.textContent = "Saving…";

		try {
			const response = await fetch("/api/signup", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					email,
					website: honeypotInput?.value ?? "",
					...attribution,
				}),
			});

			const data = (await response.json()) as {
				ok?: boolean;
				leadId?: string;
				error?: string;
			};

			if (!response.ok || !data.ok) {
				showError(data.error ?? "Unable to save your email. Please try again.");
				return;
			}

			activeLeadId = data.leadId ?? null;
			signupForm.hidden = true;
			confirmedBox.hidden = false;
			trackFirstPartyEvent("signup_completed", attribution);
		} catch {
			showError("Network error while saving. Please try again.");
		} finally {
			submitBtn.disabled = false;
			submitBtn.textContent = originalLabel;
		}
	});

	for (const chip of chips) {
		chip.addEventListener("click", () => {
			const label = chip.dataset.chip;
			if (!label) {
				return;
			}
			if (selectedChips.has(label)) {
				selectedChips.delete(label);
				chip.setAttribute("aria-pressed", "false");
			} else {
				selectedChips.add(label);
				chip.setAttribute("aria-pressed", "true");
			}
			void saveFollowUp(true);
		});
	}

	followupForm?.addEventListener("submit", async (event) => {
		event.preventDefault();
		await saveFollowUp(true);
	});
}

function initModals(): void {
	for (const trigger of document.querySelectorAll<HTMLButtonElement>("[data-open-modal]")) {
		trigger.addEventListener("click", () => {
			const targetId = trigger.dataset.openModal;
			if (!targetId) {
				return;
			}
			const dialog = document.getElementById(targetId);
			if (dialog instanceof HTMLDialogElement) {
				dialog.showModal();
			}
		});
	}

	for (const dialog of document.querySelectorAll<HTMLDialogElement>("dialog.legal-modal")) {
		dialog.querySelector("[data-close-modal]")?.addEventListener("click", () => dialog.close());
		dialog.addEventListener("click", (event) => {
			if (event.target === dialog) {
				dialog.close();
			}
		});
	}
}

function initCtaTracking(attribution: UtmAttribution): void {
	for (const link of document.querySelectorAll<HTMLElement>("[data-track-cta]")) {
		link.addEventListener("click", () => {
			trackFirstPartyEvent("cta_click", attribution);
			const heroEmail = document.getElementById("email-hero");
			if (heroEmail instanceof HTMLInputElement) {
				window.setTimeout(() => heroEmail.focus({ preventScroll: true }), 250);
			}
		});
	}
}

function bootstrap(): void {
	const config = loadRuntimeConfig();
	const attribution = captureAttribution();

	trackFirstPartyEvent("page_view", attribution);
	loadOptionalThirdPartyAnalytics(config);

	for (const widget of document.querySelectorAll<HTMLElement>("[data-signup-widget]")) {
		initSignupWidget(widget, attribution, config.savedMessage);
	}

	initModals();
	initCtaTracking(attribution);
}

bootstrap();
