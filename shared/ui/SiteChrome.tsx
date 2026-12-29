import { type FormEvent, useEffect, useRef, useState } from "react";
import type { LegalDocument, SiteConfig } from "../../sites/schema.ts";

export interface UtmAttribution {
	utm_source: string | null;
	utm_medium: string | null;
	utm_campaign: string | null;
	utm_term: string | null;
	utm_content: string | null;
	referrer: string | null;
}

export const EMPTY_ATTRIBUTION: UtmAttribution = {
	utm_source: null,
	utm_medium: null,
	utm_campaign: null,
	utm_term: null,
	utm_content: null,
	referrer: null,
};

const UTM_STORAGE_KEY = "smoke_test_utm_v1";

export function captureAttribution(): UtmAttribution {
	if (typeof window === "undefined") {
		return EMPTY_ATTRIBUTION;
	}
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
		// sessionStorage may be unavailable in strict privacy contexts
	}

	return fromUrl;
}

export function trackFirstPartyEvent(
	eventType: "page_view" | "cta_click" | "signup_completed",
	attribution: UtmAttribution,
): void {
	if (typeof window === "undefined") {
		return;
	}
	const payload = JSON.stringify({
		event_type: eventType,
		utm_source: attribution.utm_source,
		utm_campaign: attribution.utm_campaign,
		referrer: attribution.referrer,
	});

	if (navigator.sendBeacon) {
		const blob = new Blob([payload], { type: "application/json" });
		if (navigator.sendBeacon("/api/event", blob)) {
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

export function loadOptionalThirdPartyAnalytics(site: SiteConfig): void {
	if (typeof window === "undefined") {
		return;
	}
	const clarityId = site.analytics?.clarityId ?? "";
	const posthogKey = site.analytics?.posthogKey ?? "";
	const posthogHost = site.analytics?.posthogHost || "https://us.i.posthog.com";

	if (clarityId) {
		const script = document.createElement("script");
		script.async = true;
		script.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
		document.head.appendChild(script);
	}

	if (posthogKey) {
		const script = document.createElement("script");
		script.async = true;
		script.src = `${posthogHost.replace(/\/$/, "")}/static/array.js`;
		script.addEventListener("load", () => {
			const posthog = (
				window as unknown as {
					posthog?: { init: (key: string, opts: Record<string, string>) => void };
				}
			).posthog;
			posthog?.init(posthogKey, { api_host: posthogHost });
		});
		document.head.appendChild(script);
	}
}

export function useSiteAttribution(site: SiteConfig): { current: UtmAttribution } {
	const attributionRef = useRef<UtmAttribution>(EMPTY_ATTRIBUTION);

	useEffect(() => {
		const attribution = captureAttribution();
		attributionRef.current = attribution;
		trackFirstPartyEvent("page_view", attribution);
		loadOptionalThirdPartyAnalytics(site);
	}, [site]);

	return attributionRef;
}

export interface SignupWidgetProps {
	site: SiteConfig;
	instanceId: "hero" | "footer";
	ctaLabel: string;
	attributionRef: { current: UtmAttribution };
	defaultEquipmentInterest?: string;
}

export function SignupWidget({
	site,
	instanceId,
	ctaLabel,
	attributionRef,
	defaultEquipmentInterest,
}: SignupWidgetProps) {
	const [email, setEmail] = useState("");
	const [website, setWebsite] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [leadId, setLeadId] = useState<string | null>(null);
	const [confirmed, setConfirmed] = useState(false);
	const [selectedChips, setSelectedChips] = useState<Array<string>>(
		defaultEquipmentInterest ? [defaultEquipmentInterest] : [],
	);
	const [intentNote, setIntentNote] = useState("");
	const [savingFollowUp, setSavingFollowUp] = useState(false);
	const [followUpStatus, setFollowUpStatus] = useState<string | null>(null);

	const emailInputRef = useRef<HTMLInputElement>(null);

	async function persistFollowUp(chips: Array<string>, note: string): Promise<void> {
		if (!leadId || leadId === "ignored") {
			return;
		}
		const trimmedNote = note.trim();
		if (chips.length === 0 && !trimmedNote) {
			return;
		}

		setSavingFollowUp(true);
		try {
			const response = await fetch(`/api/signup/${encodeURIComponent(leadId)}`, {
				method: "PATCH",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					equipment_interest: chips,
					intent_note: trimmedNote || undefined,
				}),
			});
			if (response.ok) {
				setFollowUpStatus(site.signupFollowUp.savedMessage);
			}
		} catch {
			setFollowUpStatus("Could not save optional note right now—your email is already saved.");
		} finally {
			setSavingFollowUp(false);
		}
	}

	async function handleSignupSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError(null);

		const trimmed = email.trim();
		if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
			setError("Please enter a valid work or personal email address.");
			emailInputRef.current?.focus();
			return;
		}

		setSubmitting(true);
		try {
			const response = await fetch("/api/signup", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					email: trimmed,
					website,
					...(defaultEquipmentInterest ? { equipment_interest: [defaultEquipmentInterest] } : null),
					...attributionRef.current,
				}),
			});

			const data = (await response.json()) as {
				ok?: boolean;
				leadId?: string;
				error?: string;
			};

			if (!response.ok || !data.ok) {
				setError(data.error ?? "Unable to save your email. Please try again.");
				return;
			}

			setLeadId(data.leadId ?? null);
			setConfirmed(true);
			trackFirstPartyEvent("signup_completed", attributionRef.current);
		} catch {
			setError("Network error while saving. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}

	function handleChipToggle(chip: string) {
		const next = selectedChips.includes(chip)
			? selectedChips.filter((item) => item !== chip)
			: [...selectedChips, chip];
		setSelectedChips(next);
		void persistFollowUp(next, intentNote);
	}

	async function handleFollowUpSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		await persistFollowUp(selectedChips, intentNote);
	}

	return (
		<div className="signup-widget" data-signup-widget={instanceId}>
			{!confirmed ? (
				<form
					className="signup-form"
					data-signup-form
					noValidate
					onSubmit={(event) => {
						void handleSignupSubmit(event);
					}}
				>
					<div className="hp-field" aria-hidden="true">
						<label htmlFor={`website-${instanceId}`}>Company website</label>
						<input
							id={`website-${instanceId}`}
							name="website"
							type="text"
							tabIndex={-1}
							autoComplete="off"
							value={website}
							onChange={(event) => setWebsite(event.target.value)}
						/>
					</div>
					<div className="signup-row">
						<label className="sr-only" htmlFor={`email-${instanceId}`}>
							Work email address
						</label>
						<input
							ref={emailInputRef}
							id={`email-${instanceId}`}
							name="email"
							type="email"
							required
							autoComplete="email"
							inputMode="email"
							placeholder={site.hero.emailPlaceholder}
							className="signup-input"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
						/>
						<button
							type="submit"
							className="btn-primary signup-submit"
							data-submit-btn
							disabled={submitting}
						>
							{submitting ? "Saving…" : ctaLabel}
						</button>
					</div>
					{error ? (
						<p className="signup-error" data-signup-error role="alert">
							{error}
						</p>
					) : null}
					<p className="signup-microcopy">{site.hero.microcopy}</p>
				</form>
			) : (
				<div className="signup-confirmed" data-signup-confirmed>
					<div className="confirmed-header">
						<span className="confirmed-badge" aria-hidden="true">
							✓
						</span>
						<div>
							<p className="confirmed-title">{site.signupFollowUp.confirmedTitle}</p>
							<p className="confirmed-subtitle">{site.signupFollowUp.confirmedSubtitle}</p>
						</div>
					</div>

					<form
						className="followup-form"
						data-followup-form
						onSubmit={(event) => {
							void handleFollowUpSubmit(event);
						}}
					>
						<p className="followup-label">{site.signupFollowUp.chipsPrompt}</p>
						<div className="chip-group" role="group" aria-label="Equipment interest">
							{site.signupFollowUp.chips.map((chip) => {
								const pressed = selectedChips.includes(chip);
								return (
									<button
										key={chip}
										type="button"
										className="chip-btn"
										data-chip={chip}
										aria-pressed={pressed}
										onClick={() => handleChipToggle(chip)}
									>
										{chip}
									</button>
								);
							})}
						</div>
						<div className="followup-note-row">
							<label className="sr-only" htmlFor={`note-${instanceId}`}>
								Optional city or project note
							</label>
							<input
								id={`note-${instanceId}`}
								name="intent_note"
								type="text"
								maxLength={400}
								placeholder={site.signupFollowUp.notePlaceholder}
								className="followup-input"
								value={intentNote}
								onChange={(event) => setIntentNote(event.target.value)}
							/>
							<button
								type="submit"
								className="btn-secondary followup-submit"
								data-followup-btn
								disabled={savingFollowUp}
							>
								{site.signupFollowUp.saveLabel}
							</button>
						</div>
						{followUpStatus ? (
							<p className="followup-status" data-followup-status role="status">
								{followUpStatus}
							</p>
						) : null}
					</form>
				</div>
			)}
		</div>
	);
}

interface LegalModalProps {
	id: string;
	doc: LegalDocument;
	isOpen: boolean;
	onClose: () => void;
}

export function LegalModal({ id, doc, isOpen, onClose }: LegalModalProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) {
			return;
		}
		if (isOpen && !dialog.open) {
			dialog.showModal();
		} else if (!isOpen && dialog.open) {
			dialog.close();
		}
	}, [isOpen]);

	return (
		<dialog
			ref={dialogRef}
			id={`modal-${id}`}
			className="legal-modal"
			aria-labelledby={`modal-${id}-title`}
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onClick={(event) => {
				if (event.target === dialogRef.current) {
					onClose();
				}
			}}
		>
			<div className="modal-card">
				<div className="modal-header">
					<div>
						<h2 id={`modal-${id}-title`}>{doc.title}</h2>
						<p className="modal-date">Effective {doc.effectiveDate}</p>
					</div>
					<button
						type="button"
						className="modal-close"
						data-close-modal
						aria-label={`Close ${doc.title}`}
						onClick={onClose}
					>
						✕
					</button>
				</div>
				<div className="modal-body">
					{doc.sections.map((section) => (
						<div key={section.heading} className="modal-section">
							<h3>{section.heading}</h3>
							<p>{section.body}</p>
						</div>
					))}
				</div>
			</div>
		</dialog>
	);
}

interface SiteHeaderProps {
	site: SiteConfig;
	currentSlug?: string;
	onCtaClick: () => void;
}

export function SiteHeader({ site, currentSlug, onCtaClick }: SiteHeaderProps) {
	const equipmentPages = (site.servicePages ?? []).filter((p) => p.kind === "equipment");
	const areaPage = (site.servicePages ?? []).find((p) => p.kind === "service-area");

	return (
		<header className="site-header">
			<div className="container header-inner">
				<a href="/" className="brand-link" aria-label={`${site.brand.name} — Home`}>
					{site.brand.logo ? (
						<picture className="brand-logo-picture">
							{site.brand.logo.webpSrc ? (
								<source srcSet={site.brand.logo.webpSrc} type="image/webp" />
							) : null}
							<img
								src={site.brand.logo.src}
								alt={site.brand.logo.alt}
								width={site.brand.logo.width}
								height={site.brand.logo.height}
								className="brand-logo-img"
								decoding="async"
								fetchPriority="high"
							/>
						</picture>
					) : (
						<>
							<span className="brand-mark" aria-hidden="true">
								{site.brand.shortMark}
							</span>
							<span className="brand-text">
								<span className="brand-name">{site.brand.name}</span>
								<span className="brand-sub">{site.brand.regionLabel}</span>
							</span>
						</>
					)}
				</a>

				<nav className="site-nav" aria-label="Primary navigation">
					{equipmentPages.length > 0 ? (
						<>
							{equipmentPages.map((page) => (
								<a
									key={page.slug}
									href={`/${page.slug}`}
									aria-current={currentSlug === page.slug ? "page" : undefined}
								>
									{page.navLabel}
								</a>
							))}
							{areaPage ? (
								<a
									href={`/${areaPage.slug}`}
									aria-current={currentSlug === areaPage.slug ? "page" : undefined}
								>
									Service Area
								</a>
							) : null}
						</>
					) : (
						<>
							<a href="/#equipment">Equipment</a>
							<a href="/#how-it-works">How It Works</a>
							<a href="/#industries">Industries</a>
							<a href="/#faq">FAQ</a>
						</>
					)}
				</nav>

				<a
					href="#top-signup"
					className="btn-header"
					data-track-cta="header-cta"
					onClick={onCtaClick}
				>
					Get Rates
				</a>
			</div>
		</header>
	);
}

interface SiteFooterProps {
	site: SiteConfig;
	onOpenModal: (modal: "privacy" | "terms") => void;
}

export function SiteFooter({ site, onOpenModal }: SiteFooterProps) {
	const pages = site.servicePages ?? [];

	return (
		<footer className="site-footer">
			<div className="container footer-inner">
				<div className="footer-brand">
					{site.brand.logo?.lightSrc ? (
						<>
							<a href="/" aria-label={`${site.brand.name} — Home`}>
								<img
									src={site.brand.logo.lightSrc}
									alt={site.brand.logo.alt}
									width={site.brand.logo.width}
									height={site.brand.logo.height}
									className="footer-logo-img"
									loading="lazy"
									decoding="async"
								/>
							</a>
							<p className="footer-tagline">{site.brand.tagline}</p>
						</>
					) : (
						<>
							<span className="brand-mark brand-mark-sm" aria-hidden="true">
								{site.brand.shortMark}
							</span>
							<div>
								<strong>{site.brand.name}</strong>
								<p>{site.brand.tagline}</p>
							</div>
						</>
					)}
				</div>

				{pages.length > 0 ? (
					<nav className="footer-pages-nav" aria-label="Equipment & Service Area Pages">
						<a href="/">Home</a>
						{pages.map((page) => (
							<a key={page.slug} href={`/${page.slug}`}>
								{page.navLabel}
							</a>
						))}
					</nav>
				) : null}

				<div className="footer-links">
					<a href={`mailto:${site.brand.contactEmail}`}>{site.brand.contactEmail}</a>
					<button
						type="button"
						className="link-btn"
						data-open-modal="modal-privacy"
						onClick={() => onOpenModal("privacy")}
					>
						Privacy Policy
					</button>
					<button
						type="button"
						className="link-btn"
						data-open-modal="modal-terms"
						onClick={() => onOpenModal("terms")}
					>
						Terms of Service
					</button>
				</div>
			</div>
		</footer>
	);
}
